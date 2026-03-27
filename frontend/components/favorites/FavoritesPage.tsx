import React from "react";
import { Heart, ArrowLeft } from "lucide-react";
import ProductCard from "../common/ProductCard";
import { Listing } from "@/types";

interface FavoritesPageProps {
  currentView: string;
  setCurrentView: (view: string) => void;
  favorites: string[];
  listings: Listing[];
  toggleFavorite: (listingId: string) => void;
}

const FavoritesPage: React.FC<FavoritesPageProps> = ({
  currentView,
  setCurrentView,
  favorites,
  listings,
  toggleFavorite,
}) => {
  const favoriteListings = listings.filter((listing) =>
    favorites.includes(listing.id),
  );

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex items-center gap-4 mb-8">
          <button
            onClick={() => setCurrentView("store")}
            className="flex items-center gap-2 text-blue-600 hover:text-blue-700"
          >
            <ArrowLeft className="w-5 h-5" />
            Continue Shopping
          </button>
          <h1 className="text-2xl font-bold text-gray-900">Your Favorites</h1>
        </div>

        {favoriteListings.length === 0 ? (
          <div className="text-center py-12">
            <Heart className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <p className="text-gray-500 text-lg mb-4">
              You don't have any favorites yet
            </p>
            <button
              onClick={() => setCurrentView("store")}
              className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors"
            >
              Browse Products
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {favoriteListings.map((listing) => (
              <ProductCard key={listing.id} listing={listing} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default FavoritesPage;
