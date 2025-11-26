jsx
import React from 'react';


const destinations = [
{
id: 'hunza',
title: 'Hunza Valley',
desc: 'Known for its stunning mountains, apricot orchards and Baltit Fort.'
},
{
id: 'skardu',
title: 'Skardu',
desc: 'Gateway to K2 basecamp and surreal landscapes.'
},
{
id: 'fairy',
title: 'Fairy Meadows',
desc: 'Iconic view of Nanga Parbat, excellent for trekking and photography.'
}
];


export default function Northern() {
return (
<div className="container">
<h2>Northern Areas of Pakistan</h2>
<p>Discover our featured destinations below.</p>


<div className="grid">
{destinations.map(d => (
<div key={d.id} className="card">
<h4>{d.title}</h4>
<p>{d.desc}</p>
</div>
))}
</div>
</div>
);
}