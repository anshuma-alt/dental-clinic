import React from "react";
import "./Dentists.css";

const dentistsData = [
  {
    id: 1,
    name: "Dr. Sarah Ahmed",
    degree: "BDS - Orthodontist",
    image: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8ZG9jdG9ycyUyMGltYWdlfGVufDB8fDB8fHww",
  },
  {
    id: 2,
    name: "Dr. Emma Wilson",
    degree: "BDS - Cosmetic Dentist",
    image: "https://images.unsplash.com/photo-1582750433449-648ed127bb54?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OHx8ZG9jdG9ycyUyMGltYWdlfGVufDB8fDB8fHww",
  },
  {
    id: 3,
    name: "Dr. Michael Lee",
    degree: "BDS - Dental Surgeon",
    image: "https://images.unsplash.com/photo-1637059824899-a441006a6875?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTJ8fGRvY3RvcnMlMjBpbWFnZXxlbnwwfHwwfHx8MA%3D%3D",
  },
  {
    id: 4,
    name: "Dr. Olivia Brown",
    degree: "BDS - Pediatric Dentist",
    image: "https://images.unsplash.com/photo-1612943733919-f9661f1331f5?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NTJ8fGRvY3RvcnMlMjBpbWFnZXxlbnwwfHwwfHx8MA%3D%3D",
  },
  {
    id: 5,
    name: "Dr. John Carter",
    degree: "BDS - Implant Specialist",
    image: "https://images.unsplash.com/photo-1659353888212-431919976995?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OTh8fGRvY3RvcnMlMjBpbWFnZXxlbnwwfHwwfHx8MA%3D%3D",
  },
  {
    id: 6,
    name: "Dr. Sophia Lee",
    degree: "BDS - Endodontist",
    image: "https://images.unsplash.com/photo-1769072610024-5b8a50f05c73?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTAyfHxkb2N0b3JzJTIwaW1hZ2V8ZW58MHx8MHx8fDA%3D",
  },
  {
    id: 7,
    name: "Dr. Daniel Smith",
    degree: "BDS - Prosthodontist",
    image: "https://images.unsplash.com/photo-1758691461513-88a0aef72160?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTEzfHxkb2N0b3JzJTIwaW1hZ2V8ZW58MHx8MHx8fDA%3D",
  },
  {
    id: 8,
    name: "Dr. Ava Johnson",
    degree: "BDS - Periodontist",
    image: "https://images.unsplash.com/photo-1618498082410-b4aa22193b38?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTQ5fHxkb2N0b3JzJTIwaW1hZ2V8ZW58MHx8MHx8fDA%3D",
  },
];

function Dentists() {
  return (
    <section className="dentists-section">
      <div className="dentists-container">
        <div className="dentists-header">
          <p className="dentists-tag">✦ OUR TEAM</p>
          <h2>
            A Multi Specialty <span>Dental Group</span>
          </h2>
          <p className="dentists-subtext">
            A team of experienced dentists dedicated to precise, comfortable,
            and patient-focused care.
          </p>
        </div>

        <div className="dentists-grid">
          {dentistsData.map((doc) => (
            <div className="dentist-card" key={doc.id}>
              <img src={doc.image} alt={doc.name} />

              <div className="dentist-overlay">
                <h3>{doc.name}</h3>
                <p>{doc.degree}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Dentists;