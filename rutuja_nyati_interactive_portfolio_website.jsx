export default function Portfolio() {
  const skills = [
    'Supply Chain Planning',
    'SAP MM',
    'Power BI',
    'Tableau',
    'SQL',
    'Advanced Excel',
    'Procurement (P2P)',
    'Demand Forecasting',
    'Inventory Management',
    'Business Analysis'
  ];

  const experience = [
    {
      role: 'Senior Analyst',
      company: 'Flextronics',
      duration: 'March 2024 – March 2025',
      points: [
        'Managed supply chain planning, procurement, production planning, and inventory optimization.',
        'Executed Material Requirement Planning (MRP) and validated forecasts.',
        'Created Power BI & Tableau dashboards for reporting and strategic insights.',
        'Performed demand forecasting, variance analysis, and inventory optimization.'
      ]
    },
    {
      role: 'Analyst',
      company: 'Warner Electronics (I) Pvt Ltd',
      duration: 'March 2023 – March 2024',
      points: [
        'Conducted sales and operational analysis using Excel and Google Sheets.',
        'Improved reporting accuracy and operational efficiency.',
        'Reduced fraudulent charges through analytical monitoring and controls.'
      ]
    },
    {
      role: 'Professional Maths Teacher',
      company: 'Cosmic Academy',
      duration: 'March 2021 – March 2023',
      points: [
        'Taught Mathematics to students of Std. 8, 9 & 10.',
        'Conducted Olympiad preparation classes and analytical problem-solving sessions.',
        'Developed strong communication and leadership skills through teaching.'
      ]
    }
  ];

  const projects = [
    {
      title: 'Airbnb Tableau Dashboard',
      description: 'Interactive Tableau dashboard analyzing Airbnb trends and business insights.',
      link: 'https://public.tableau.com/app/profile/rutuja.nyati/viz/airbnbdashboardassignment/Dashboard1'
    },
    {
      title: 'Executive Dashboard',
      description: 'Business performance dashboard created using Tableau & Power BI.',
      link: 'https://public.tableau.com/app/profile/rutuja.nyati/viz/executivedashboard1_16805134597310/Dashboard1'
    },
    {
      title: 'Bank Market Churn Analysis',
      description: 'Customer churn analysis project using MySQL and data analytics techniques.',
      link: '#'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-rose-50 via-fuchsia-50 to-purple-100 text-gray-800 overflow-x-hidden">
      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-6 py-16 grid md:grid-cols-2 gap-10 items-center">
        <div>
          <p className="text-purple-700 font-semibold tracking-wide uppercase mb-2">
            Portfolio
          </p>
          <h1 className="text-5xl font-bold leading-tight mb-4">
            Rutuja Nyati
          </h1>
          <h2 className="text-2xl font-semibold text-gray-600 mb-6">
            Senior Analyst | Supply Chain Planning | Data Analytics
          </h2>

          <p className="text-lg leading-relaxed text-gray-600 mb-8">
            Results-driven Business Analyst / Data Analyst with 2.5+ years of experience in Supply Chain Planning, Procurement (P2P), SAP MM, Reporting, Dashboarding, and Business Analysis. Skilled in Power BI, Tableau, SQL, Excel, and ERP systems with strong expertise in demand forecasting, inventory management, and operational analytics.
          </p>

          <div className="flex flex-wrap gap-4">
            <a
              href="https://www.linkedin.com/in/rutuja-nyati-8a4665240"
              target="_blank"
              className="bg-purple-700 text-white px-6 py-3 rounded-2xl shadow-lg hover:scale-105 transition"
            >
              LinkedIn Profile
            </a>

            <a
              href="https://forage-uploads-prod.s3.amazonaws.com/completion-certificates/Accenture%20North%20America/hzmoNKtzvAzXsEqx8_Accenture%20North%20America_24roQhNYKvJh3M7ni_1702314710501_completion_certificate.pdf"
              target="_blank"
              className="border border-purple-700 text-purple-700 px-6 py-3 rounded-2xl hover:bg-purple-50 transition"
            >
              Download Resume
            </a>
          </div>
        </div>

        <div className="flex justify-center">
          <div className="relative">
            <img
              src="/mnt/data/WhatsApp Image 2026-05-12 at 5.06.04 PM.jpeg"
              alt="Rutuja"
              className="w-[360px] h-[500px] object-cover rounded-[32px] shadow-2xl border-4 border-white rotate-[-2deg] hover:rotate-0 transition duration-500"
            />
            <div className="absolute -bottom-5 -right-5 bg-white rounded-2xl shadow-xl p-4">
              <p className="text-sm text-gray-500">Experience</p>
              <p className="text-2xl font-bold text-purple-700">2.5+ Years</p>
            </div>
          </div>
        </div>
      </section>

      {/* Skills */}
      <section className="max-w-7xl mx-auto px-6 py-12">
        <h2 className="text-3xl font-bold mb-8">Skills & Expertise</h2>

        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          {skills.map((skill) => (
            <div
              key={skill}
              className="bg-white rounded-2xl shadow-md p-4 text-center font-medium hover:shadow-xl transition"
            >
              {skill}
            </div>
          ))}
        </div>
      </section>

      {/* Experience */}
      <section className="max-w-7xl mx-auto px-6 py-12">
        <h2 className="text-3xl font-bold mb-8">Professional Experience</h2>

        <div className="space-y-8">
          {experience.map((exp) => (
            <div
              key={exp.company}
              className="bg-white rounded-3xl shadow-lg p-8"
            >
              <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                <div>
                  <h3 className="text-2xl font-bold">{exp.role}</h3>
                  <p className="text-purple-700 font-medium">{exp.company}</p>
                </div>

                <span className="text-gray-500 mt-2 md:mt-0">
                  {exp.duration}
                </span>
              </div>

              <ul className="space-y-2 text-gray-600 list-disc ml-5">
                {exp.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Projects */}
      <section className="max-w-7xl mx-auto px-6 py-12">
        <h2 className="text-3xl font-bold mb-8">Analytics Projects & Dashboards</h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project) => (
            <div
              key={project.title}
              className="bg-white rounded-3xl shadow-lg overflow-hidden hover:scale-[1.02] transition"
            >
              <div className="h-48 bg-gradient-to-br from-purple-200 to-purple-100" />

              <div className="p-6">
                <h3 className="text-xl font-bold mb-3">{project.title}</h3>
                <p className="text-gray-600 mb-4">{project.description}</p>

                <a
                  target="_blank"
                  href={project.link}
                  className="text-purple-700 font-semibold"
                >
                  Open Interactive Dashboard →
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Certifications */}
      <section className="max-w-7xl mx-auto px-6 py-12">
        <h2 className="text-3xl font-bold mb-8">Certifications</h2>

        <div className="bg-white rounded-3xl shadow-lg p-8">
          <h3 className="text-2xl font-semibold mb-2">
            Data Analytics Program – Accenture by Forage
          </h3>
          <p className="text-gray-600">
            Completed hands-on analytics training focused on business insights, dashboarding, data analysis, and reporting. Verified certification from Accenture North America via Forage.
          </p>
        </div>
      </section>

      {/* Contact */}
      <section className="max-w-7xl mx-auto px-6 py-16">
        <div className="bg-gradient-to-r from-purple-700 to-fuchsia-700 rounded-[36px] p-10 text-white text-center shadow-2xl">
          <h2 className="text-4xl font-bold mb-4">
            Let’s Connect
          </h2>

          <p className="text-lg text-purple-100 mb-8 max-w-2xl mx-auto">
            Open to opportunities in Supply Chain Planning, Data Analytics, SAP MM, Procurement, and Business Analysis.
          </p>

          <div className="flex flex-wrap justify-center gap-4">
            <a
              href="mailto:rutujanyati@gmail.com"
              className="bg-white text-purple-700 px-6 py-3 rounded-2xl font-semibold"
            >
              Email Me
            </a>

            <a
              href="https://www.linkedin.com/in/rutuja-nyati-8a4665240"
              target="_blank"
              className="border border-white px-6 py-3 rounded-2xl font-semibold"
            >
              LinkedIn
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
