import {
  FaUsers,
  FaBriefcase,
  FaAward,
  FaHandshake
} from "react-icons/fa";

const About = () => {
  const stats = [
    { icon: <FaUsers className="text-4xl text-indigo-600" />, number: "50,000+", label: "Active Users" },
    { icon: <FaBriefcase className="text-4xl text-indigo-600" />, number: "10,000+", label: "Job Listings" },
    { icon: <FaAward className="text-4xl text-indigo-600" />, number: "2,500+", label: "Companies" },
    { icon: <FaHandshake className="text-4xl text-indigo-600" />, number: "15,000+", label: "Successful Matches" },
  ];

  const team = [
    {
      name: "Sarah Johnson",
      role: "CEO & Founder",
      bio: "Experienced tech entrepreneur with a passion for connecting talent with opportunities.",
      image: "/src/assets/images/person1.jpeg"
    },
    {
      name: "Michael Chen",
      role: "CTO",
      bio: "Technology expert with over 15 years of experience in software development and AI.",
      image: "/src/assets/images/person2.jpeg"
    },
    {
      name: "Emily Rodriguez",
      role: "Head of Design",
      bio: "Creative designer focused on creating intuitive user experiences that delight our users.",
      image: "/src/assets/images/person3.jpeg"
    },
    {
      name: "David Kim",
      role: "Head of Operations",
      bio: "Operations specialist ensuring our platform runs smoothly and efficiently.",
      image: "/src/assets/images/person4.jpeg"
    }
  ];


  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-r from-indigo-600 to-blue-600 text-white">
        <div className="container mx-auto px-6 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">About JobPortal</h1>
          <p className="text-xl max-w-3xl mx-auto">
            Connecting talented professionals with amazing opportunities since 2015.
            Our mission is to make job searching and hiring simple, efficient, and effective.
          </p>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 text-center">
            {stats.map((stat, index) => (
              <div key={index} className="p-6">
                <div className="flex justify-center items-center mb-4"> {/* Changed this line */}
                  {stat.icon}
                </div>
                <h3 className="text-3xl font-bold text-gray-800 mb-2">{stat.number}</h3>
                <p className="text-gray-600">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-gray-800 mb-8 text-center">Our Story</h2>

            <div className="prose prose-lg text-gray-700">
              <p className="mb-6">
                JobPortal was founded in 2025 with a simple vision: to create a platform that makes
                job searching and hiring as seamless as possible. We noticed that traditional job boards
                were often cluttered, inefficient, and frustrating for both job seekers and employers.
              </p>

              <p className="mb-6">
                Our team of passionate developers, designers, and HR professionals came together to
                build a better solution. We leveraged cutting-edge technology and user-centered design
                to create a platform that simplifies the entire process.
              </p>

              <p className="mb-6">
                Today, JobPortal serves thousands of users across various industries, helping job seekers
                find their dream positions and employers discover exceptional talent. We continue to
                innovate and improve our platform based on user feedback and changing market needs.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-6">
          <h2 className="text-3xl font-bold text-gray-800 mb-12 text-center">Our Team</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, index) => (
              <div key={index} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition">
                <img src={member.image} alt={member.name} className="w-full h-48 object-cover" />
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-gray-800 mb-1">{member.name}</h3>
                  <p className="text-indigo-600 mb-3">{member.role}</p>
                  <p className="text-gray-600">{member.bio}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-16 bg-indigo-600 text-white">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold mb-8">Our Mission</h2>
          <p className="text-xl max-w-3xl mx-auto">
            To empower individuals to find meaningful work and organizations to find exceptional talent
            through innovative technology and a human-centered approach.
          </p>
        </div>
      </section>
    </div>
  );
};

export default About;