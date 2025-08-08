import React from 'react';
import { ChefHat, Award, Star, Cake } from 'lucide-react';

const AboutChef: React.FC = () => {
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            <ChefHat className="inline-block w-10 h-10 text-pink-600 mr-2" />
            About the Chef
          </h2>
          <p className="text-xl text-gray-600">
            Meet the mastermind behind our delicious creations
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          {/* Chef's Photo and Bio */}
          <div className="space-y-8">
          <div className="relative h-[640px] w-[480px] md:h-[960px] md:w-[720px] rounded-2xl overflow-hidden">
  <img
    src="/chef.jpg"
    alt="Chef Portrait"
    className="absolute inset-0 w-full h-full object-contain"
  />
</div>

            
            <div className="space-y-4">
              <h3 className="text-2xl font-bold text-gray-900">Chef Synthia Mtombo</h3>
              <p className="text-gray-600">
                With over 3 years of experience in the culinary arts, Chef Synthia Mtombo brings a unique blend of traditional techniques and modern innovation to every creation. 
                Her passion for baking started at a young age and has since evolved into a celebrated career dedicated to crafting exquisite, memorable desserts.
              </p>
              
              <div className="flex flex-wrap gap-4">
                <div className="flex items-center text-gray-600">
                  <Award className="w-5 h-5 mr-2" />
                  <span>Master Pastry Chef</span>
                </div>
                <div className="flex items-center text-gray-600">
                  <Star className="w-5 h-5 mr-2" />
                  <span>5-Star Rating</span>
                </div>
                <div className="flex items-center text-gray-600">
                  <Cake className="w-5 h-5 mr-2" />
                  <span>Specializes in Custom Cakes</span>
                </div>
              </div>
            </div>
          </div>

          {/* Chef's Story */}
          <div className="space-y-8">
            <h3 className="text-2xl font-bold text-gray-900">Chef's Story</h3>
            <div className="space-y-6">
              <p className="text-gray-600">
                Chef Synthia Mtombo's journey began in the bustling kitchens of Zimbabwe, where she honed her craft under some of the country's finest pastry chefs. 
                Her dedication to perfection and attention to detail have earned her accolades from critics and customers alike.
              </p>
              
              <p className="text-gray-600">
                What sets Chef Synthia apart is her commitment to using only the finest, locally-sourced ingredients and her ability to create stunning, edible works of art 
                that not only look beautiful but taste extraordinary.
              </p>

              <div className="bg-white rounded-2xl shadow-lg p-6">
                <h4 className="text-xl font-semibold text-gray-900 mb-4">Chef's Signature Creations</h4>
                <ul className="space-y-3">
                  <li className="flex items-center text-gray-600">
                    <Cake className="w-5 h-5 mr-2 text-pink-600" />
                    <span>Wedding Cakes</span>
                  </li>
                  <li className="flex items-center text-gray-600">
                    <Cake className="w-5 h-5 mr-2 text-pink-600" />
                    <span>Birthday Celebrations</span>
                  </li>
                  <li className="flex items-center text-gray-600">
                    <Cake className="w-5 h-5 mr-2 text-pink-600" />
                    <span>Custom Themed Cakes</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutChef;
