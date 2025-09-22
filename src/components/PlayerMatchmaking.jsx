import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { usePaymentContext } from '../hooks/usePaymentContext';
import { MapPin, Clock, Star, Users } from 'lucide-react';

export default function PlayerMatchmaking() {
  const { state, dispatch } = useApp();
  const { createSession } = usePaymentContext();
  const [selectedCourt, setSelectedCourt] = useState(null);
  const [bookingTime, setBookingTime] = useState('');
  const [isBooking, setIsBooking] = useState(false);
  const [bookingSuccess, setBookingSuccess] = useState(false);

  const players = [
    {
      userId: 1,
      username: 'TomPrague',
      skillLevel: 'intermediate',
      availability: 'Available now',
      bio: 'Love playing nohejbal in evenings',
      profilePicUrl: null
    },
    {
      userId: 2,
      username: 'AnnaB',
      skillLevel: 'advanced',
      availability: 'Weekends only',
      bio: 'Former professional player, now coaching',
      profilePicUrl: null
    },
    {
      userId: 3,
      username: 'MarekSport',
      skillLevel: 'beginner',
      availability: 'Flexible schedule',
      bio: 'New to nohejbal, eager to learn',
      profilePicUrl: null
    }
  ];

  const handleBookCourt = async (court) => {
    if (!bookingTime) {
      alert('Please select a time for booking');
      return;
    }

    setIsBooking(true);
    try {
      await createSession('$0.01'); // Court booking fee
      
      const newGame = {
        gameId: Date.now(),
        courtId: court.courtId,
        dateTime: bookingTime,
        players: [state.user?.userId || 1],
        status: 'open',
        organizerId: state.user?.userId || 1
      };
      
      dispatch({ type: 'ADD_GAME', payload: newGame });
      setBookingSuccess(true);
      setSelectedCourt(null);
      setBookingTime('');
    } catch (error) {
      console.error('Booking failed:', error);
      alert('Booking failed. Please try again.');
    } finally {
      setIsBooking(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="card p-6">
        <h2 className="text-2xl font-semibold mb-6">Player & Court Matchmaking</h2>
        <p className="text-text-secondary mb-6">
          Find players with similar skill levels and book available courts for your games.
        </p>
      </div>

      {bookingSuccess && (
        <div className="card p-4 bg-green-900/20 border-green-500">
          <p className="text-green-400">Court booked successfully! Check your games in the dashboard.</p>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Available Players */}
        <div className="card p-6">
          <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
            <Users size={20} />
            Available Players
          </h3>
          <div className="space-y-4">
            {players.map((player) => (
              <div key={player.userId} className="bg-background p-4 rounded-lg border border-border">
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <h4 className="font-medium">{player.username}</h4>
                    <div className="flex items-center gap-2 text-sm text-text-secondary">
                      <Star size={14} />
                      <span className="capitalize">{player.skillLevel}</span>
                    </div>
                  </div>
                  <button className="btn-primary text-xs px-3 py-1">
                    Invite
                  </button>
                </div>
                <p className="text-sm text-text-secondary mb-2">{player.bio}</p>
                <div className="flex items-center gap-2 text-xs text-accent">
                  <Clock size={12} />
                  {player.availability}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Available Courts */}
        <div className="card p-6">
          <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
            <MapPin size={20} />
            Available Courts
          </h3>
          <div className="space-y-4">
            {state.courts.map((court) => (
              <div key={court.courtId} className="bg-background p-4 rounded-lg border border-border">
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <h4 className="font-medium">{court.name}</h4>
                    <p className="text-sm text-text-secondary">{court.location}</p>
                  </div>
                  <span className="text-accent font-medium text-sm">{court.bookingRate}</span>
                </div>
                <p className="text-xs text-text-secondary mb-3">
                  Available: {court.availabilitySchedule.join(', ')}
                </p>
                
                {selectedCourt?.courtId === court.courtId ? (
                  <div className="space-y-3">
                    <input
                      type="datetime-local"
                      value={bookingTime}
                      onChange={(e) => setBookingTime(e.target.value)}
                      className="input w-full text-sm"
                      min={new Date().toISOString().slice(0, 16)}
                    />
                    <div className="flex gap-2">
                      <button
                        onClick={() => handleBookCourt(court)}
                        disabled={isBooking}
                        className="btn-accent text-xs px-3 py-2 flex-1"
                      >
                        {isBooking ? 'Processing...' : 'Confirm Booking'}
                      </button>
                      <button
                        onClick={() => setSelectedCourt(null)}
                        className="bg-surface hover:bg-border text-text font-medium px-3 py-2 rounded-lg transition-colors duration-200 text-xs"
                      >
                        Cancel
                      </button>
                    </div>
                  </div>
                ) : (
                  <button
                    onClick={() => setSelectedCourt(court)}
                    className="btn-primary text-xs px-3 py-2 w-full"
                  >
                    Book Court
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}