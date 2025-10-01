
import React from 'react';

const AboutPage: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto bg-surface p-8 rounded-lg">
      <h1 className="text-4xl font-bold text-center text-secondary mb-6">About AnimeOasis</h1>
      <div className="prose prose-invert lg:prose-xl mx-auto text-textSecondary space-y-6">
        <p>
          Welcome to <span className="font-bold text-primary">AnimeOasis</span>, the ultimate sanctuary for anime lovers and collectors. 
          We were born from a shared passion for the captivating stories, breathtaking art, and unforgettable characters that define the world of anime.
        </p>
        <p>
          Our mission is simple: to bring you a curated collection of the highest quality anime merchandise, from meticulously detailed character figures that bring your heroes to life, to vibrant posters that turn your walls into a gallery of your favorite scenes. We believe that being a fan is about more than just watching; it's about celebrating the art and making it a part of your world.
        </p>
        <p>
          Every item in our store is carefully selected to ensure authenticity and quality. We partner with trusted suppliers to provide officially licensed products, so you can be confident that you're getting the real deal.
        </p>
        <p>
          Thank you for joining us on this journey. We hope you find your next treasure here at AnimeOasis.
        </p>
      </div>
    </div>
  );
};

export default AboutPage;
