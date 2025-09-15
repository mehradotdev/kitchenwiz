import Link from 'next/link';
import { Clock, Users, ArrowRight } from 'lucide-react';

const weeklyMeals = [
  {
    id: 1,
    name: 'Swedish Meatballs with Creamy Dill Sauce',
    description:
      'Traditional Swedish meatballs served with creamy dill sauce, lingonberries, and roasted vegetables',
    image:
      'https://images.pexels.com/photos/2338407/pexels-photo-2338407.jpeg?auto=compress&cs=tinysrgb&w=600',
    cookTime: '15 min',
    servings: '2-4 people',
    dietary: ['Gluten-friendly option available'],
  },
  {
    id: 2,
    name: 'Pan-Seared Salmon with Herb Butter',
    description:
      'Fresh Atlantic salmon with herb butter, seasonal vegetables, and lemon-infused quinoa',
    image:
      'https://images.pexels.com/photos/842571/pexels-photo-842571.jpeg?auto=compress&cs=tinysrgb&w=600',
    cookTime: '12 min',
    servings: '2-4 people',
    dietary: ['Flexitarian', 'Gluten-free'],
  },
  {
    id: 3,
    name: 'Mediterranean Chicken Tagine',
    description:
      'Slow-cooked chicken with olives, preserved lemons, and aromatic spices, served with couscous',
    image:
      'https://images.pexels.com/photos/2338407/pexels-photo-2338407.jpeg?auto=compress&cs=tinysrgb&w=600',
    cookTime: '18 min',
    servings: '2-4 people',
    dietary: ['Nut-free'],
  },
];

export default function WeeklyMenu() {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-3xl font-sans font-bold uppercase text-gray-900 sm:text-4xl">
            This Week's ALREADY Menu
          </h2>
          <p className="mt-4 text-xl text-gray-600">
            Three carefully crafted meals, ready in 15 minutes or less
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8">
          {weeklyMeals.map((meal) => (
            <div
              key={meal.id}
              className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow"
            >
              <div className="aspect-w-16 aspect-h-12">
                <img
                  src={meal.image}
                  alt={meal.name}
                  className="w-full h-48 object-cover"
                />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-3">{meal.name}</h3>
                <p className="text-gray-600 mb-4">{meal.description}</p>

                <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                  <div className="flex items-center">
                    <Clock className="h-4 w-4 mr-1" />
                    <span>{meal.cookTime}</span>
                  </div>
                  <div className="flex items-center">
                    <Users className="h-4 w-4 mr-1" />
                    <span>{meal.servings}</span>
                  </div>
                </div>

                <div className="space-y-1">
                  {meal.dietary.map((diet, index) => (
                    <span
                      key={index}
                      className="inline-block bg-green-100 text-green-800 text-xs px-2 py-1 rounded mr-1"
                    >
                      {diet}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <Link
            href="/menu"
            className="inline-flex items-center px-8 py-3 bg-green-600 text-white font-medium rounded-md hover:bg-green-700 transition-colors text-lg"
          >
            View Complete Menu & Order
            <ArrowRight className="ml-2 h-5 w-5" />
          </Link>
        </div>
      </div>
    </section>
  );
}
