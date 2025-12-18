<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Materi;
use App\Models\ProgressMateri;
use App\Helpers\ApiResponse;
use App\Http\Resources\MateriListResource;
use App\Http\Resources\MateriResource;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;
use Illuminate\Support\Facades\Storage;

class MateriController extends Controller
{
    /**
     * GET /api/materi
     * List semua materi dengan pagination
     */
    public function index(Request $request)
    {
        $query = Materi::with('pembuat');

        // Filter by is_published (untuk guru/admin)
        if ($request->has('is_published') && in_array(auth()->user()->role, ['guru', 'admin'])) {
            $query->where('is_published', $request->is_published);
        } else {
            // Siswa hanya bisa lihat yang published
            if (auth()->user()->role === 'siswa') {
                $query->published();
            }
        }

        // Search by judul
        if ($request->has('search')) {
            $query->where('judul', 'like', '%' . $request->search . '%');
        }

        // Sort by urutan
        $query->orderBy('urutan', 'asc');

        $perPage = $request->get('per_page', 10);
        $materi = $query->paginate($perPage);

        // Tambahkan info progress untuk siswa
        if (auth()->user()->role === 'siswa') {
            $userId = auth()->id();
            $materi->getCollection()->transform(function ($item) use ($userId) {
                $progress = ProgressMateri::where('materi_id', $item->id)
                    ->where('siswa_id', $userId)
                    ->first();
                
                $item->is_selesai = $progress ? $progress->is_selesai : false;
                $item->durasi_belajar = $progress ? $progress->durasi_belajar : 0;
                
                return $item;
            });
        }

        return ApiResponse::paginated(
            $materi->setCollection(
                $materi->getCollection()->map(fn($item) => new MateriListResource($item))
            ),
            'Materi retrieved successfully'
        );
    }

    /**
     * GET /api/materi/{id}
     * Detail materi
     */
    public function show($id)
    {
        $materi = Materi::with('pembuat')->find($id);

        if (!$materi) {
            return ApiResponse::notFound('Materi not found');
        }

        // Siswa hanya bisa lihat materi yang published
        if (auth()->user()->role === 'siswa' && !$materi->is_published) {
            return ApiResponse::forbidden('This materi is not published yet');
        }

        // Update terakhir dibuka untuk siswa
        if (auth()->user()->role === 'siswa') {
            $progress = ProgressMateri::firstOrCreate(
                [
                    'siswa_id' => auth()->id(),
                    'materi_id' => $materi->id,
                ],
                [
                    'is_selesai' => false,
                    'durasi_belajar' => 0,
                ]
            );

            $progress->terakhir_dibuka = now();
            $progress->save();
        }

        return ApiResponse::success(
            new MateriResource($materi),
            'Materi detail retrieved successfully'
        );
    }

    /**
     * POST /api/materi
     * Create materi baru (guru/admin only)
     */
    public function store(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'judul' => 'required|string|max:255',
            'deskripsi' => 'required|string',
            'konten' => 'required|string',
            'file_materi' => 'nullable|file|mimes:pdf,doc,docx,ppt,pptx,mp4,mp3|max:51200', // Max 50MB
            'thumbnail' => 'nullable|image|mimes:jpg,jpeg,png|max:2048', // Max 2MB
            'urutan' => 'nullable|integer|min:1',
            'is_published' => 'boolean',
        ]);

        if ($validator->fails()) {
            return ApiResponse::validationError($validator->errors());
        }

        // Handle file upload
        $fileMateriPath = null;
        if ($request->hasFile('file_materi')) {
            $fileMateriPath = $request->file('file_materi')->store('materi/files', 'public');
        }

        // Handle thumbnail upload
        $thumbnailPath = null;
        if ($request->hasFile('thumbnail')) {
            $thumbnailPath = $request->file('thumbnail')->store('materi/thumbnails', 'public');
        }

        $materi = Materi::create([
            'judul' => $request->judul,
            'deskripsi' => $request->deskripsi,
            'konten' => $request->konten,
            'file_materi' => $fileMateriPath,
            'thumbnail' => $thumbnailPath,
            'dibuat_oleh' => auth()->id(),
            'urutan' => $request->urutan ?? 1,
            'is_published' => $request->is_published ?? false,
        ]);

        return ApiResponse::success(
            new MateriResource($materi->load('pembuat')),
            'Materi created successfully',
            201
        );
    }

    /**
     * PUT /api/materi/{id}
     * Update materi (guru/admin only)
     */
    public function update(Request $request, $id)
    {
        $materi = Materi::find($id);

        if (!$materi) {
            return ApiResponse::notFound('Materi not found');
        }

        // Cek permission (hanya pembuat atau admin yang bisa edit)
        if ($materi->dibuat_oleh !== auth()->id() && auth()->user()->role !== 'admin') {
            return ApiResponse::forbidden('You can only edit your own materi');
        }

        $validator = Validator::make($request->all(), [
            'judul' => 'string|max:255',
            'deskripsi' => 'string',
            'konten' => 'string',
            'file_materi' => 'nullable|file|mimes:pdf,doc,docx,ppt,pptx,mp4,mp3|max:51200',
            'thumbnail' => 'nullable|image|mimes:jpg,jpeg,png|max:2048',
            'urutan' => 'integer|min:1',
            'is_published' => 'boolean',
        ]);

        if ($validator->fails()) {
            return ApiResponse::validationError($validator->errors());
        }

        // Handle file upload
        if ($request->hasFile('file_materi')) {
            // Delete old file
            if ($materi->file_materi) {
                Storage::disk('public')->delete($materi->file_materi);
            }
            $materi->file_materi = $request->file('file_materi')->store('materi/files', 'public');
        }

        // Handle thumbnail upload
        if ($request->hasFile('thumbnail')) {
            // Delete old thumbnail
            if ($materi->thumbnail) {
                Storage::disk('public')->delete($materi->thumbnail);
            }
            $materi->thumbnail = $request->file('thumbnail')->store('materi/thumbnails', 'public');
        }

        $materi->update($request->only([
            'judul', 'deskripsi', 'konten', 'urutan', 'is_published'
        ]));

        return ApiResponse::success(
            new MateriResource($materi->load('pembuat')),
            'Materi updated successfully'
        );
    }

    /**
     * DELETE /api/materi/{id}
     * Delete materi (guru/admin only)
     */
    public function destroy($id)
    {
        $materi = Materi::find($id);

        if (!$materi) {
            return ApiResponse::notFound('Materi not found');
        }

        // Cek permission (hanya pembuat atau admin yang bisa delete)
        if ($materi->dibuat_oleh !== auth()->id() && auth()->user()->role !== 'admin') {
            return ApiResponse::forbidden('You can only delete your own materi');
        }

        // Delete files
        if ($materi->file_materi) {
            Storage::disk('public')->delete($materi->file_materi);
        }
        if ($materi->thumbnail) {
            Storage::disk('public')->delete($materi->thumbnail);
        }

        $materi->delete();

        return ApiResponse::success(null, 'Materi deleted successfully');
    }

    /**
     * POST /api/materi/{id}/complete
     * Mark materi as complete (siswa only)
     * 🎮 AUTO REWARD: +10 poin
     */
    public function complete($id)
    {
        $user = auth()->user();

        if ($user->role !== 'siswa') {
            return ApiResponse::forbidden('Only siswa can complete materi');
        }

        $materi = Materi::find($id);

        if (!$materi) {
            return ApiResponse::notFound('Materi not found');
        }

        if (!$materi->is_published) {
            return ApiResponse::forbidden('This materi is not published yet');
        }

        // Get or create progress
        $progress = ProgressMateri::firstOrCreate(
            [
                'siswa_id' => $user->id,
                'materi_id' => $materi->id,
            ],
            [
                'is_selesai' => false,
                'durasi_belajar' => 0,
            ]
        );

        // Jika sudah selesai sebelumnya, jangan kasih poin lagi
        if ($progress->is_selesai) {
            return ApiResponse::success([
                'message' => 'Materi already completed',
                'progress' => $progress,
            ], 'Materi already completed');
        }

        // Mark as complete
        $progress->is_selesai = true;
        $progress->save();

        // 🎮 REWARD: Kasih poin +10
        $user->tambahPoin(
            10,
            'materi_selesai',
            $materi->id,
            "Menyelesaikan materi: {$materi->judul}"
        );

        // 🎮 CHECK LENCANA: Cek apakah dapat lencana baru
        $user->cekLencanaOtomatis();

        return ApiResponse::success([
            'message' => 'Materi completed! +10 poin earned',
            'progress' => $progress,
            'total_poin' => $user->total_poin,
            'materi_selesai' => $user->materi_selesai,
        ], 'Materi completed successfully');
    }
}
