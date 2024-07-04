import React from "react";
import FeaturedBusiness from "./FeaturedBusiness/FeaturedBusiness";
import EdgeBusiness from "./edgeBusinesses/EdgeBusiness";
import ProfileBanner from "./profileBanner/profileBanner";
import BusinessCard from "../../components/BusinessCard/BusinessCard";
import LocationHours from "./LocationHours/LocationHours";

export default function businessProfile() {
  return (
    <div>
      <ProfileBanner />
      <EdgeBusiness />
      <BusinessCard />
      <LocationHours />
      {/* <FeaturedBusiness /> */}
    </div>
  );
}
