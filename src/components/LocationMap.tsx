import React, { useRef, useState } from 'react';
import { GoogleMap, LoadScript, Marker } from '@react-google-maps/api';
import { GoogleMapProps } from '@react-google-maps/api';

interface LocationMapProps {
  apiKey?: string;
}

const containerStyle = {
  width: '100%',
  height: '400px',
};

const center = {
  lat: -34.1596, // Lwandle Strand coordinates
  lng: 18.6761,
};

const LocationMap: React.FC<LocationMapProps> = ({ apiKey }) => {
  const [map, setMap] = useState<google.maps.Map | null>(null);
  const mapRef = useRef<HTMLDivElement>(null);

  const onLoad = (map: google.maps.Map) => {
    setMap(map);
  };

  const onUnmount = () => {
    setMap(null);
  };

  if (!apiKey) {
    return (
      <div className="h-64 flex items-center justify-center text-red-500">
        Please add your Google Maps API key in the environment variables
      </div>
    );
  }

  return (
    <div className="relative">
      <LoadScript
        googleMapsApiKey={apiKey}
        libraries={['places']}
      >
        <GoogleMap
          mapContainerStyle={containerStyle}
          center={center}
          zoom={15}
          onLoad={onLoad}
          onUnmount={onUnmount}
        >
          <Marker
            position={center}
            title="Cee's Bakery"
            label={{
              text: 'Cee\'s Bakery',
              color: '#fff',
              fontSize: '14px',
              fontWeight: 'bold',
            }}
          />
        </GoogleMap>
      </LoadScript>
      <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 bg-white/90 backdrop-blur-sm px-4 py-2 rounded-full text-sm text-gray-700">
        31828 Racaza, Lwandle Strand, Cape Town
      </div>
    </div>
  );
};

export default LocationMap;
