import { useState } from "react";

import CEOImg from "../assets/CEO.jpg";
import CTOImg from "../assets/CTO.jpg";
import COOImg from "../assets/COO.jpg";
import CMOImg from "../assets/CMO.jpg";
import CSOImg from "../assets/CSO.jpg";
import CAOImg from "../assets/CAO.jpg";



const team = [
  { name: "Reuben Cherian", role: "CEO", photo: CEOImg },
  { name: "Rishi Koppisetti", role: "CTO", photo: CTOImg},
  { name: "Omar Helmy", role: "COO", photo: COOImg},
  { name: "Rithika Nagireddy", role: "CMO", photo: CMOImg },
  { name: "Chahel Tarigonda", role: "CSO", photo: CSOImg},
  { name: "Bhavesh Anchala", role: "CAO", photo: CAOImg},

  { name: "Kaushik Jegath", role: "Director of DevOps"},
  { name: "Sanjana Challagundla", role: "Director of Product Design"},
  { name: "Akshaj Sriachutananda", role: "Director of Backend Design"},
  { name: "Sara Sangar", role: "Director of Human Resources"},
  { name: "Tejas Aravind", role: "Director of Finance"},
  { name: "Carlo Caccamisi II", role: "Director of Accounts"},
];


export default function About() {
  return (
    <section className="page">
      <div className="card">
        <h1 className="title">About Us</h1>
        <p className="lead leadWidth">
          We’re building a next-generation social and rewards platform built to help Gen-Z
          balance work, life, and connection. Users use Ulyfe to discover local events,
          complete quests, and earn U-Points that unlock food, bar deals, rideshare credits,
          and more. Businesses use Ulyfe Business Premium to run digital quests, track foot
          traffic, launch targeted campaigns, and grow recurring customers.
        </p>

        <div className="grid2" style={{ marginTop: 16 }}>
          <div className="miniCard">
            <h2 className="h2">For Students</h2>
            <ul className="list">
              <li>Discover local events and experiences</li>
              <li>Complete quests and earn U-Points</li>
              <li>Redeem rewards in the real world</li>
            </ul>
          </div>

          <div className="miniCard">
            <h2 className="h2">For Businesses</h2>
            <ul className="list">
              <li>Create digital quests and promotions</li>
              <li>Track engagement and foot traffic</li>
              <li>Build loyal, recurring customers</li>
            </ul>
          </div>
        </div>
      </div>

      <div className="card">
        <h2 className="h2">Meet the Team</h2>

        <div className="teamGrid" style={{ marginTop: 14 }}>
          {team.map((m) => (
            <div key={m.name} className="teamCard">
              <img className="avatarImg" src={m.photo} alt={`${m.name} headshot`} />
              <div>
                <div className="teamName">{m.name}</div>
                <div className="muted">{m.role}</div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}