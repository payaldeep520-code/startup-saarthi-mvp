export interface LocationOption {
  name: string;
  type: 'state' | 'ut';
  officialCode?: string;
  capitalOrMajorCity?: string;
  popularDistricts?: string[];
}

export const ALL_INDIAN_STATES: LocationOption[] = [
  { name: 'Andhra Pradesh', type: 'state', capitalOrMajorCity: 'Amaravati / Visakhapatnam', popularDistricts: ['Visakhapatnam', 'Vijayawada', 'Guntur', 'Tirupati'] },
  { name: 'Arunachal Pradesh', type: 'state', capitalOrMajorCity: 'Itanagar', popularDistricts: ['Papum Pare', 'Changlang', 'West Kameng'] },
  { name: 'Assam', type: 'state', capitalOrMajorCity: 'Dispur / Guwahati', popularDistricts: ['Kamrup Metropolitan (Guwahati)', 'Dibrugarh', 'Silchar', 'Jorhat'] },
  { name: 'Bihar', type: 'state', capitalOrMajorCity: 'Patna', popularDistricts: ['Patna', 'Gaya', 'Muzaffarpur', 'Bhagalpur'] },
  { name: 'Chhattisgarh', type: 'state', capitalOrMajorCity: 'Raipur', popularDistricts: ['Raipur', 'Durg / Bhilai', 'Bilaspur', 'Rajnandgaon'] },
  { name: 'Goa', type: 'state', capitalOrMajorCity: 'Panaji', popularDistricts: ['North Goa (Panaji)', 'South Goa (Margao)'] },
  { name: 'Gujarat', type: 'state', capitalOrMajorCity: 'Gandhinagar / Ahmedabad', popularDistricts: ['Ahmedabad', 'Surat', 'Vadodara', 'Rajkot', 'Gandhinagar'] },
  { name: 'Haryana', type: 'state', capitalOrMajorCity: 'Chandigarh / Gurugram', popularDistricts: ['Gurugram', 'Faridabad', 'Panchkula', 'Panipat', 'Karnal'] },
  { name: 'Himachal Pradesh', type: 'state', capitalOrMajorCity: 'Shimla / Dharamshala', popularDistricts: ['Shimla', 'Kangra (Dharamshala)', 'Solan (Baddi)', 'Mandi'] },
  { name: 'Jharkhand', type: 'state', capitalOrMajorCity: 'Ranchi', popularDistricts: ['Ranchi', 'East Singhbhum (Jamshedpur)', 'Dhanbad', 'Bokaro'] },
  { name: 'Karnataka', type: 'state', capitalOrMajorCity: 'Bengaluru', popularDistricts: ['Bengaluru Urban', 'Mysuru', 'Dakshina Kannada (Mangaluru)', 'Dharwad (Hubballi)'] },
  { name: 'Kerala', type: 'state', capitalOrMajorCity: 'Thiruvananthapuram / Kochi', popularDistricts: ['Ernakulam (Kochi)', 'Thiruvananthapuram', 'Kozhikode', 'Thrissur'] },
  { name: 'Madhya Pradesh', type: 'state', capitalOrMajorCity: 'Bhopal / Indore', popularDistricts: ['Indore', 'Bhopal', 'Gwalior', 'Jabalpur', 'Ujjain'] },
  { name: 'Maharashtra', type: 'state', capitalOrMajorCity: 'Mumbai', popularDistricts: ['Mumbai City', 'Mumbai Suburban', 'Pune', 'Thane', 'Nagpur', 'Nashik'] },
  { name: 'Manipur', type: 'state', capitalOrMajorCity: 'Imphal', popularDistricts: ['Imphal West', 'Imphal East', 'Churachandpur'] },
  { name: 'Meghalaya', type: 'state', capitalOrMajorCity: 'Shillong', popularDistricts: ['East Khasi Hills (Shillong)', 'West Garo Hills (Tura)'] },
  { name: 'Mizoram', type: 'state', capitalOrMajorCity: 'Aizawl', popularDistricts: ['Aizawl', 'Lunglei', 'Champhai'] },
  { name: 'Nagaland', type: 'state', capitalOrMajorCity: 'Kohima / Dimapur', popularDistricts: ['Kohima', 'Dimapur', 'Mokokchung'] },
  { name: 'Odisha', type: 'state', capitalOrMajorCity: 'Bhubaneswar', popularDistricts: ['Khurda (Bhubaneswar)', 'Cuttack', 'Sundargarh (Rourkela)', 'Ganjam'] },
  { name: 'Punjab', type: 'state', capitalOrMajorCity: 'Chandigarh / Ludhiana', popularDistricts: ['Ludhiana', 'Amritsar', 'Jalandhar', 'SAS Nagar (Mohali)', 'Patiala'] },
  { name: 'Rajasthan', type: 'state', capitalOrMajorCity: 'Jaipur', popularDistricts: ['Jaipur', 'Jodhpur', 'Udaipur', 'Kota', 'Alwar'] },
  { name: 'Sikkim', type: 'state', capitalOrMajorCity: 'Gangtok', popularDistricts: ['Gangtok', 'Namchi', 'Gyalshing'] },
  { name: 'Tamil Nadu', type: 'state', capitalOrMajorCity: 'Chennai', popularDistricts: ['Chennai', 'Coimbatore', 'Madurai', 'Tiruchirappalli', 'Salem'] },
  { name: 'Telangana', type: 'state', capitalOrMajorCity: 'Hyderabad', popularDistricts: ['Hyderabad', 'Rangareddy', 'Medchal-Malkajgiri', 'Warangal Urban'] },
  { name: 'Tripura', type: 'state', capitalOrMajorCity: 'Agartala', popularDistricts: ['West Tripura (Agartala)', 'Gomati', 'Dhalai'] },
  { name: 'Uttar Pradesh', type: 'state', capitalOrMajorCity: 'Lucknow', popularDistricts: ['Gautam Buddha Nagar (Noida)', 'Lucknow', 'Kanpur Nagar', 'Ghaziabad', 'Varanasi', 'Agra'] },
  { name: 'Uttarakhand', type: 'state', capitalOrMajorCity: 'Dehradun', popularDistricts: ['Dehradun', 'Haridwar', 'Udham Singh Nagar', 'Nainital'] },
  { name: 'West Bengal', type: 'state', capitalOrMajorCity: 'Kolkata', popularDistricts: ['Kolkata', 'North 24 Parganas', 'Howrah', 'Darjeeling (Siliguri)', 'Paschim Bardhaman'] }
];

export const ALL_UNION_TERRITORIES: LocationOption[] = [
  { name: 'Andaman and Nicobar Islands', type: 'ut', capitalOrMajorCity: 'Port Blair', popularDistricts: ['South Andaman (Port Blair)', 'North and Middle Andaman', 'Nicobar'] },
  { name: 'Chandigarh', type: 'ut', capitalOrMajorCity: 'Chandigarh', popularDistricts: ['Chandigarh'] },
  { name: 'Dadra and Nagar Haveli and Daman and Diu', type: 'ut', capitalOrMajorCity: 'Daman', popularDistricts: ['Daman', 'Diu', 'Dadra and Nagar Haveli'] },
  { name: 'Delhi (National Capital Territory)', type: 'ut', capitalOrMajorCity: 'New Delhi', popularDistricts: ['New Delhi', 'South Delhi', 'Central Delhi', 'East Delhi', 'North Delhi', 'West Delhi'] },
  { name: 'Jammu and Kashmir', type: 'ut', capitalOrMajorCity: 'Srinagar / Jammu', popularDistricts: ['Srinagar', 'Jammu', 'Anantnag', 'Baramulla', 'Udhampur'] },
  { name: 'Ladakh', type: 'ut', capitalOrMajorCity: 'Leh / Kargil', popularDistricts: ['Leh', 'Kargil'] },
  { name: 'Lakshadweep', type: 'ut', capitalOrMajorCity: 'Kavaratti', popularDistricts: ['Lakshadweep'] },
  { name: 'Puducherry', type: 'ut', capitalOrMajorCity: 'Puducherry', popularDistricts: ['Puducherry', 'Karaikal', 'Mahe', 'Yanam'] }
];

export const ALL_INDIAN_LOCATIONS: LocationOption[] = [
  ...ALL_INDIAN_STATES,
  ...ALL_UNION_TERRITORIES
];

export const ALL_LOCATION_NAMES: string[] = ALL_INDIAN_LOCATIONS.map(l => l.name);

export function findLocation(nameOrQuery: string): LocationOption | undefined {
  if (!nameOrQuery) return undefined;
  const clean = nameOrQuery.toLowerCase().trim();
  return ALL_INDIAN_LOCATIONS.find(loc => 
    loc.name.toLowerCase() === clean ||
    loc.name.toLowerCase().includes(clean) ||
    clean.includes(loc.name.toLowerCase())
  );
}
