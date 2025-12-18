import React, { createContext, useContext, useState, useEffect } from "react";

const ProgressContext = createContext();

export function useProgress() {
  const context = useContext(ProgressContext);
  if (!context) {
    throw new Error("useProgress must be used within ProgressProvider");
  }
  return context;
}

export function ProgressProvider({ children }) {
  // Load progress from localStorage
  const [progress, setProgress] = useState(() => {
    const saved = localStorage.getItem("yosinau_progress");
    return saved ? JSON.parse(saved) : {
      materials: {}, // { lessonId: { completed: true, percentage: 100, lastAccessed: timestamp } }
      quizzes: {},   // { quizId: { score: 80, attempts: 2, bestScore: 85 } }
      assignments: {} // { assignmentId: { submitted: true, score: 90 } }
    };
  });

  // Save to localStorage whenever progress changes
  useEffect(() => {
    localStorage.setItem("yosinau_progress", JSON.stringify(progress));
  }, [progress]);

  // Mark material as completed
  const completeMaterial = (lessonId) => {
    setProgress((prev) => ({
      ...prev,
      materials: {
        ...prev.materials,
        [lessonId]: {
          completed: true,
          percentage: 100,
          lastAccessed: Date.now(),
        },
      },
    }));
  };

  // Update material progress (for scroll tracking)
  const updateMaterialProgress = (lessonId, percentage) => {
    setProgress((prev) => ({
      ...prev,
      materials: {
        ...prev.materials,
        [lessonId]: {
          completed: percentage >= 100,
          percentage: Math.min(percentage, 100),
          lastAccessed: Date.now(),
        },
      },
    }));
  };

  // Mark material as accessed
  const accessMaterial = (lessonId) => {
    setProgress((prev) => ({
      ...prev,
      materials: {
        ...prev.materials,
        [lessonId]: {
          ...prev.materials[lessonId],
          lastAccessed: Date.now(),
        },
      },
    }));
  };

  // Save quiz result
  const saveQuizResult = (quizId, score) => {
    setProgress((prev) => {
      const currentQuiz = prev.quizzes[quizId] || { attempts: 0, bestScore: 0 };
      return {
        ...prev,
        quizzes: {
          ...prev.quizzes,
          [quizId]: {
            score,
            attempts: currentQuiz.attempts + 1,
            bestScore: Math.max(score, currentQuiz.bestScore),
            lastAttempt: Date.now(),
          },
        },
      };
    });
  };

  // Submit assignment
  const submitAssignment = (assignmentId, score = null) => {
    setProgress((prev) => ({
      ...prev,
      assignments: {
        ...prev.assignments,
        [assignmentId]: {
          submitted: true,
          score,
          submittedAt: Date.now(),
        },
      },
    }));
  };

  // Get material progress
  const getMaterialProgress = (lessonId) => {
    return progress.materials[lessonId] || { completed: false, percentage: 0 };
  };

  // Get quiz progress
  const getQuizProgress = (quizId) => {
    return progress.quizzes[quizId] || { attempts: 0, bestScore: 0 };
  };

  // Get overall statistics
  const getStatistics = () => {
    const totalMaterials = Object.keys(progress.materials).length;
    const completedMaterials = Object.values(progress.materials).filter(
      (m) => m.completed
    ).length;
    
    const totalQuizzes = Object.keys(progress.quizzes).length;
    const avgQuizScore =
      totalQuizzes > 0
        ? Object.values(progress.quizzes).reduce((sum, q) => sum + q.bestScore, 0) / totalQuizzes
        : 0;

    return {
      totalMaterials,
      completedMaterials,
      completionPercentage: totalMaterials > 0 ? (completedMaterials / totalMaterials) * 100 : 0,
      totalQuizzes,
      avgQuizScore: Math.round(avgQuizScore),
    };
  };

  const value = {
    progress,
    completeMaterial,
    updateMaterialProgress,
    accessMaterial,
    saveQuizResult,
    submitAssignment,
    getMaterialProgress,
    getQuizProgress,
    getStatistics,
  };

  return (
    <ProgressContext.Provider value={value}>
      {children}
    </ProgressContext.Provider>
  );
}
