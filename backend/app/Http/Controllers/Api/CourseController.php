<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Course;

class CourseController extends Controller
{
    // GET all courses
    public function index()
    {
        return response()->json(Course::all(), 200);
    }

    // GET course by id
    public function show($id)
    {
        $course = Course::find($id);
        if (!$course) {
            return response()->json(['message' => 'Course not found'], 404);
        }
        return response()->json($course, 200);
    }

    // POST create course
    public function store(Request $request)
    {
        $request->validate([
            'nilai_1' => 'nullable|integer',
            'nilai_2' => 'nullable|integer',
            'nilai_3' => 'nullable|integer',
        ]);

        $course = Course::create($request->all());

        return response()->json($course, 201);
    }

    // PUT update course
    public function update(Request $request, $id)
    {
        $course = Course::find($id);
        if (!$course) {
            return response()->json(['message' => 'Course not found'], 404);
        }

        $course->update($request->all());

        return response()->json($course, 200);
    }

    // DELETE course
    public function destroy($id)
    {
        $course = Course::find($id);
        if (!$course) {
            return response()->json(['message' => 'Course not found'], 404);
        }

        $course->delete();

        return response()->json(['message' => 'Course deleted successfully'], 200);
    }
}
