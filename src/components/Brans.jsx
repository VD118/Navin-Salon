import React from 'react'



  const brands = [
  { name: 'Neutron', img: 'https://cdn-icons-png.flaticon.com/512/906/906343.png' },
  { name: 'Monday', img: 'https://cdn.worldvectorlogo.com/logos/monday-1.svg' },
  { name: 'Teams', img: 'https://cdn-icons-png.flaticon.com/512/5968/5968844.png' },
  { name: 'HubSpot', img: 'https://cdn-icons-png.flaticon.com/512/888/888879.png' },
  { name: 'Twiter', img: 'https://cdn-icons-png.flaticon.com/512/733/733635.png' },
  { name: 'Zoom', img: 'https://cdn-icons-png.flaticon.com/512/906/906324.png' },
];

const Brans = () => {
  return (
    <div className="brand-container space-x-7 relative left-0">
      <h2>Follow's Us On:</h2>
      {brands.map((brand, index) => (
        <div key={index} className="brand">
          <img src={brand.img} alt={brand.name} />
          <div className="tooltip">{brand.name}</div>
        </div>
      ))}
    </div>
  );
};


export default Brans
