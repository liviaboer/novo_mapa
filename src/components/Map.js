import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet"; 

function Map() {
    const pontos = [ 
        { id: 1, name: "Refil Central", coords: [-23.55, -46.63] }, // São Paulo 
        { id: 2, name: "Refil Norte", coords: [-23.48, -46.62] }, // Zona Norte 
        { id: 3, name: "Refil Sul", coords: [-23.65, -46.70] } // Zona Sul 
        ]; 
        
        return ( 
        <div> 
            <h1>ecoRefil</h1> 
            <MapContainer center={[-23.55, -46.63]} // Posição inicial (SP) 
            zoom={12} 
            style={{ height: "500px", width: "100%" }} 
            > 
            <TileLayer 
            attribution='&copy; <a href="https://www.openstreetmap.org/">OpenStreetMap</a>' url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" /> 
            
            {pontos.map((ponto) => ( 
                <Marker key={ponto.id} position={ponto.coords}> 
                <Popup>{ponto.name}</Popup> </Marker> ))} 
                </MapContainer> </div> ); 
                
            } 
            
            export default Map;
