import React from 'react';
import { Star, Clock, Users } from 'lucide-react';
import './AboutChef.css';

const AboutChef: React.FC = () => {
  return (
    <div className="about-chef-container">
      <section className="chef-hero">
        <div className="chef-image">
          <img 
            src="/src/assets/Sythia.jpg" 
            alt="Chef in the kitchen"
            className="chef-photo"
          />
        </div>
        <div className="chef-info">
          <h1>Meet Our Master Chef</h1>
          <h2>Master Chef Sythia Mtombo</h2>
          <p className="chef-quote">
            "Baking is not just about creating delicious treats; it's about bringing joy to people's lives."
          </p>
        </div>
      </section>

      <section className="chef-details">
        <div className="chef-experience">
          <div className="experience-item">
            <Clock className="icon" />
            <div>
              <h3>3+ Years Experience</h3>
              <p>Mastering the art of baking</p>
            </div>
          </div>
          <div className="experience-item">
            <Users className="icon" />
            <div>
              <h3>1000+ Satisfied Customers</h3>
              <p>Delivering happiness through our creations</p>
            </div>
          </div>
        </div>

        <div className="chef-story">
          <h2>Our Chef's Story</h2>
          <p>
            Chef Sythia Mtombo has been passionate about baking since childhood. With over 3 years of experience in the culinary arts,
            she brings a unique blend of traditional techniques and modern innovation to every creation. Her expertise in crafting
            exquisite pastries and desserts has earned her recognition in the baking community.
          </p>
          <p>
            At Cees Bakery, Chef Sythia leads our team with her creative vision and dedication to quality. She believes that every
            ingredient tells a story, and she carefully selects only the finest, locally-sourced materials for our products.
            Her attention to detail and commitment to excellence ensures that every piece of our bakery's creations is a masterpiece.
          </p>
        </div>
      </section>

      <section className="awards">
        <h2>Awards & Recognition</h2>
        <div className="awards-grid">
          <div className="award-item">
            <Star className="icon" />
            <h3>Best Bakery of the Year</h3>
            <p>Zimbabwe Local Food Awards 2023</p>
          </div>
          <div className="award-item">
            <Star className="icon" />
            <h3>Outstanding Pastry Chef</h3>
            <p>National Baking Competition</p>
          </div>
          <div className="award-item">
            <Star className="icon" />
            <h3>Customer Choice Award</h3>
            <p>Foodie Magazine 2022</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutChef;