import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { usePaymentContext } from '../hooks/usePaymentContext';
import { Building, Globe, Mail, Phone, DollarSign, Users } from 'lucide-react';

export default function SponsorDiscovery() {
  const { state } = useApp();
  const { createSession } = usePaymentContext();
  const [selectedSponsor, setSelectedSponsor] = useState(null);
  const [isContacting, setIsContacting] = useState(false);
  const [contactSuccess, setContactSuccess] = useState(false);

  const handleContactSponsor = async (sponsor) => {
    setIsContacting(true);
    try {
      await createSession('$0.005'); // Contact fee
      setContactSuccess(true);
      setSelectedSponsor(null);
    } catch (error) {
      console.error('Contact failed:', error);
      alert('Failed to contact sponsor. Please try again.');
    } finally {
      setIsContacting(false);
    }
  };

  const sponsorshipTypes = [
    {
      type: "Equipment Sponsorship",
      description: "Balls, nets, and training gear",
      typical: "$500-2000",
      icon: Building
    },
    {
      type: "Event Sponsorship",
      description: "Tournament and competition support",
      typical: "$1000-5000",
      icon: Users
    },
    {
      type: "Club Sponsorship",
      description: "Ongoing support for local clubs",
      typical: "$2000-10000",
      icon: DollarSign
    }
  ];

  const extendedSponsors = [
    ...state.sponsors,
    {
      sponsorId: 2,
      name: "Czech Sports Foundation",
      industry: "Non-profit",
      offering: "Youth development programs",
      contactPerson: "Maria Novak",
      websiteUrl: "https://czechsports.cz"
    },
    {
      sponsorId: 3,
      name: "Prague Business Network",
      industry: "Business Services",
      offering: "Event venue and catering",
      contactPerson: "Pavel Dvorak",
      websiteUrl: "https://praguebusiness.com"
    }
  ];

  return (
    <div className="space-y-6">
      <div className="card p-6">
        <h2 className="text-2xl font-semibold mb-4">Sponsor Discovery</h2>
        <p className="text-text-secondary">
          Connect with local businesses and sponsors to support your nohejbal club or events.
        </p>
      </div>

      {contactSuccess && (
        <div className="card p-4 bg-green-900/20 border-green-500">
          <p className="text-green-400">Contact request sent successfully! The sponsor will reach out to you soon.</p>
        </div>
      )}

      {/* Sponsorship Types */}
      <div className="card p-6">
        <h3 className="text-lg font-semibold mb-4">Sponsorship Opportunities</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {sponsorshipTypes.map(({ type, description, typical, icon: Icon }) => (
            <div key={type} className="bg-background p-4 rounded-lg border border-border">
              <div className="flex items-center gap-3 mb-3">
                <Icon size={20} className="text-accent" />
                <h4 className="font-medium">{type}</h4>
              </div>
              <p className="text-sm text-text-secondary mb-2">{description}</p>
              <p className="text-xs text-accent font-medium">Typical: {typical}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Available Sponsors */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {extendedSponsors.map((sponsor) => (
          <div key={sponsor.sponsorId} className="card p-6">
            <div className="flex items-start justify-between mb-4">
              <div>
                <h4 className="font-medium text-lg mb-1">{sponsor.name}</h4>
                <p className="text-sm text-accent mb-2">{sponsor.industry}</p>
                <p className="text-sm text-text-secondary">{sponsor.offering}</p>
              </div>
              <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center">
                <Building size={20} className="text-white" />
              </div>
            </div>

            {sponsor.contactPerson && (
              <div className="mb-4 space-y-2">
                <div className="flex items-center gap-2 text-sm text-text-secondary">
                  <Mail size={14} />
                  <span>Contact: {sponsor.contactPerson}</span>
                </div>
                {sponsor.websiteUrl && (
                  <div className="flex items-center gap-2 text-sm text-text-secondary">
                    <Globe size={14} />
                    <a href={sponsor.websiteUrl} className="text-accent hover:underline">
                      {sponsor.websiteUrl}
                    </a>
                  </div>
                )}
              </div>
            )}

            <div className="flex gap-3">
              <button
                onClick={() => handleContactSponsor(sponsor)}
                disabled={isContacting}
                className="btn-accent flex-1"
              >
                {isContacting ? 'Contacting...' : 'Contact ($0.005)'}
              </button>
              <button className="bg-surface hover:bg-border text-text font-medium px-4 py-2 rounded-lg transition-colors duration-200">
                View Details
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* How to Attract Sponsors */}
      <div className="card p-6">
        <h3 className="text-lg font-semibold mb-4">How to Attract Sponsors</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <h4 className="font-medium">For Clubs</h4>
            <ul className="space-y-2 text-sm text-text-secondary">
              <li>• Show consistent membership growth</li>
              <li>• Document community involvement</li>
              <li>• Provide visibility opportunities</li>
              <li>• Demonstrate professional organization</li>
            </ul>
          </div>
          <div className="space-y-4">
            <h4 className="font-medium">For Events</h4>
            <ul className="space-y-2 text-sm text-text-secondary">
              <li>• Offer multiple sponsorship levels</li>
              <li>• Provide marketing reach data</li>
              <li>• Include social media promotion</li>
              <li>• Guarantee minimum attendance</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}