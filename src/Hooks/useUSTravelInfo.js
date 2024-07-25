import { useState } from "react";

const useUSTravelInfo = () => {
  const [showTravelInfo, setShowTravelInfo] = useState(false);
  const [driversLicenseDetails, setDriversLicenseDetails] = useState(false);
  const [showVisaInfo, setShowVisaInfo] = useState(false);
  const [visits, setVisits] = useState([{ id: 1, date: '', month: '', year: '', stay: '', stayUnit: '' }]);

  const handleRadioChange = (e) => {
    setShowTravelInfo(e.target.value === "yes");
  };

  const handleDriversLicenseChange = (e) => {
    setDriversLicenseDetails(e.target.value === "yes");
  };

  const handleVisaChange = (e) => {
    setShowVisaInfo(e.target.value === "yes");
  };

  const addVisit = () => {
    setVisits([...visits, { id: visits.length + 1, date: '', month: '', year: '', stay: '', stayUnit: '' }]);
  };

  const removeVisit = (id) => {
    setVisits(visits.filter(visit => visit.id !== id));
  };

  const handleVisitChange = (id, field, value) => {
    setVisits(
      visits.map((visit) =>
        visit.id === id ? { ...visit, [field]: value } : visit
      )
    );
  };

  return {
    showTravelInfo,
    driversLicenseDetails,
    showVisaInfo,
    handleRadioChange,
    handleDriversLicenseChange,
    handleVisaChange,
    visits,
    addVisit,
    removeVisit,
    handleVisitChange,
  };
};

export default useUSTravelInfo;
