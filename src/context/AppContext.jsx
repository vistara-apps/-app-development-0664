import React, { createContext, useContext, useReducer } from 'react';

const AppContext = createContext();

const initialState = {
  user: null,
  currentView: 'dashboard',
  courts: [
    {
      courtId: 1,
      name: "Prague Sport Center",
      location: "Prague, CZ",
      availabilitySchedule: ["09:00-21:00"],
      bookingRate: "$15/hour"
    },
    {
      courtId: 2,
      name: "Brno Athletic Club",
      location: "Brno, CZ",
      availabilitySchedule: ["08:00-20:00"],
      bookingRate: "$12/hour"
    }
  ],
  games: [],
  posts: [
    {
      postId: 1,
      authorId: 1,
      content: "Looking for players for tomorrow's match at Prague Sport Center!",
      timestamp: new Date().toISOString(),
      likes: 5,
      comments: 2
    }
  ],
  trainingModules: [
    {
      moduleId: 1,
      title: "Basic Serving Techniques",
      description: "Learn the fundamentals of nohejbal serving",
      difficultyLevel: "beginner",
      coachId: 1
    },
    {
      moduleId: 2,
      title: "Advanced Spike Techniques",
      description: "Master powerful spike attacks",
      difficultyLevel: "advanced",
      coachId: 1
    }
  ],
  sponsors: [
    {
      sponsorId: 1,
      name: "SportTech Pro",
      industry: "Sports Equipment",
      offering: "Equipment sponsorship for clubs"
    }
  ]
};

function appReducer(state, action) {
  switch (action.type) {
    case 'SET_USER':
      return { ...state, user: action.payload };
    case 'SET_VIEW':
      return { ...state, currentView: action.payload };
    case 'ADD_GAME':
      return { ...state, games: [...state.games, action.payload] };
    case 'ADD_POST':
      return { ...state, posts: [...state.posts, action.payload] };
    case 'LIKE_POST':
      return {
        ...state,
        posts: state.posts.map(post =>
          post.postId === action.payload
            ? { ...post, likes: post.likes + 1 }
            : post
        )
      };
    default:
      return state;
  }
}

export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(appReducer, initialState);

  return (
    <AppContext.Provider value={{ state, dispatch }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within AppProvider');
  }
  return context;
}