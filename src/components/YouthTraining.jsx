import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { usePaymentContext } from '../hooks/usePaymentContext';
import { Play, BookOpen, Star, Clock, Lock } from 'lucide-react';

export default function YouthTraining() {
  const { state } = useApp();
  const { createSession } = usePaymentContext();
  const [unlockedModules, setUnlockedModules] = useState(new Set([1])); // Module 1 is free
  const [isUnlocking, setIsUnlocking] = useState(false);

  const handleUnlockModule = async (moduleId) => {
    setIsUnlocking(true);
    try {
      await createSession('$0.02'); // Training module unlock fee
      setUnlockedModules(prev => new Set([...prev, moduleId]));
    } catch (error) {
      console.error('Unlock failed:', error);
      alert('Failed to unlock module. Please try again.');
    } finally {
      setIsUnlocking(false);
    }
  };

  const getDifficultyColor = (level) => {
    switch (level) {
      case 'beginner': return 'text-green-400';
      case 'intermediate': return 'text-yellow-400';
      case 'advanced': return 'text-red-400';
      default: return 'text-text-secondary';
    }
  };

  const drills = [
    {
      title: "Wall Serving Practice",
      description: "Practice basic serves against a wall to improve accuracy",
      duration: "15 minutes",
      difficulty: "beginner"
    },
    {
      title: "Partner Passing Drill",
      description: "Improve ball control with a partner",
      duration: "20 minutes", 
      difficulty: "intermediate"
    },
    {
      title: "Spike Training",
      description: "Master powerful attack techniques",
      duration: "30 minutes",
      difficulty: "advanced"
    }
  ];

  return (
    <div className="space-y-6">
      <div className="card p-6">
        <h2 className="text-2xl font-semibold mb-4">Youth Training Modules</h2>
        <p className="text-text-secondary">
          Structured training resources, drills, and tips for young players and aspiring coaches.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Training Modules */}
        <div className="space-y-4">
          <h3 className="text-lg font-semibold">Training Modules</h3>
          {state.trainingModules.map((module) => {
            const isUnlocked = unlockedModules.has(module.moduleId);
            
            return (
              <div key={module.moduleId} className="card p-6">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex-1">
                    <h4 className="font-medium mb-2">{module.title}</h4>
                    <p className="text-sm text-text-secondary mb-3">{module.description}</p>
                    
                    <div className="flex items-center gap-4 text-xs">
                      <span className={`flex items-center gap-1 ${getDifficultyColor(module.difficultyLevel)}`}>
                        <Star size={12} />
                        {module.difficultyLevel}
                      </span>
                      <span className="text-text-secondary">Coach ID: {module.coachId}</span>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-2">
                    {!isUnlocked && <Lock size={16} className="text-text-secondary" />}
                  </div>
                </div>
                
                {isUnlocked ? (
                  <button className="btn-primary flex items-center gap-2 w-full justify-center">
                    <Play size={16} />
                    Start Training
                  </button>
                ) : (
                  <button
                    onClick={() => handleUnlockModule(module.moduleId)}
                    disabled={isUnlocking}
                    className="btn-accent flex items-center gap-2 w-full justify-center"
                  >
                    <Lock size={16} />
                    {isUnlocking ? 'Unlocking...' : 'Unlock ($0.02)'}
                  </button>
                )}
              </div>
            );
          })}
        </div>

        {/* Practice Drills */}
        <div className="space-y-4">
          <h3 className="text-lg font-semibold">Practice Drills</h3>
          {drills.map((drill, index) => (
            <div key={index} className="card p-6">
              <h4 className="font-medium mb-2">{drill.title}</h4>
              <p className="text-sm text-text-secondary mb-3">{drill.description}</p>
              
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4 text-xs">
                  <span className="flex items-center gap-1 text-text-secondary">
                    <Clock size={12} />
                    {drill.duration}
                  </span>
                  <span className={`flex items-center gap-1 ${getDifficultyColor(drill.difficulty)}`}>
                    <Star size={12} />
                    {drill.difficulty}
                  </span>
                </div>
                
                <button className="btn-primary text-xs px-3 py-1">
                  View Details
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Coaching Tips */}
      <div className="card p-6">
        <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
          <BookOpen size={20} />
          Coaching Tips
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-background p-4 rounded-lg border border-border">
            <h4 className="font-medium mb-2">Focus on Fundamentals</h4>
            <p className="text-sm text-text-secondary">
              Young players should master basic techniques before moving to advanced skills.
            </p>
          </div>
          <div className="bg-background p-4 rounded-lg border border-border">
            <h4 className="font-medium mb-2">Make It Fun</h4>
            <p className="text-sm text-text-secondary">
              Incorporate games and challenges to keep young players engaged and motivated.
            </p>
          </div>
          <div className="bg-background p-4 rounded-lg border border-border">
            <h4 className="font-medium mb-2">Progressive Training</h4>
            <p className="text-sm text-text-secondary">
              Gradually increase difficulty and complexity as players develop their skills.
            </p>
          </div>
          <div className="bg-background p-4 rounded-lg border border-border">
            <h4 className="font-medium mb-2">Positive Reinforcement</h4>
            <p className="text-sm text-text-secondary">
              Encourage effort and improvement rather than just focusing on results.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}