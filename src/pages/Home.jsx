// src/pages/Home.jsx
import React from "react";
import Hero from "@/components/Hero";
import CourseCard from "@/components/CourseCard";
import Testimonials from "@/components/Testimonials";

const Home = () => {
  return (
    <main id="main-content" className="container">
      {/* Hero Section */}
      <Hero
        title="Welcome to EduLearn 🚀"
        subtitle="Your one-stop platform for learning, courses, and community growth."
        buttonText="Get Started"
      />

      {/* Courses Overview Section */}
      <section className="grid grid-3" aria-label="Featured Courses">
        <CourseCard
          title="Interactive Courses"
          description="Learn at your own pace with curated courses."
        />
        <CourseCard
          title="Community Forums"
          description="Engage with fellow learners and instructors."
        />
        <CourseCard
          title="Track Progress"
          description="Monitor your achievements and growth."
        />
      </section>

      {/* Testimonials Section */}
      <Testimonials
        title="What our learners say"
        testimonials={[
          { text: "This platform changed my life!", author: "Jane D." },
          { text: "Highly interactive courses!", author: "John S." },
        ]}
      />
    </main>
  );
};

export default Home;
