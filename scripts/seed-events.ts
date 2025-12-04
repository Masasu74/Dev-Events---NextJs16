import { config } from 'dotenv';
import { resolve } from 'path';

// Load environment variables from project root
config({ path: resolve(process.cwd(), '.env') });

// Import modules (they will read env vars at runtime, not at import time for the function calls)
import connectDB from '@/lib/mongodb';
import Event from '@/database/event.model';

// Sample event data with all required fields
const eventsData = [
  {
    title: "React Summit US 2025",
    slug: "react-summit-us-2025",
    description: "Join the largest React conference in the United States. Learn from industry leaders, network with fellow developers, and discover the latest trends in React ecosystem.",
    overview: "React Summit US 2025 brings together the React community for three days of talks, workshops, and networking. Featuring speakers from Meta, Vercel, and other leading companies.",
    image: "/images/event1.png",
    venue: "Moscone Center",
    location: "San Francisco, CA, USA",
    date: "2025-11-07",
    time: "09:00 AM",
    mode: "offline",
    audience: "Developers, Engineers, Tech Enthusiasts",
    agenda: [
      "09:00 - Registration & Breakfast",
      "10:00 - Keynote: The Future of React",
      "11:00 - Building Scalable React Applications",
      "12:00 - Lunch Break",
      "13:30 - React Server Components Deep Dive",
      "15:00 - State Management Best Practices",
      "16:30 - Networking & Coffee Break",
      "17:00 - Panel Discussion: React Ecosystem"
    ],
    organizer: "React Summit Organizing Committee",
    tags: ["React", "JavaScript", "Frontend", "Web Development"]
  },
  {
    title: "KubeCon + CloudNativeCon Europe 2026",
    slug: "kubecon-cloudnativecon-eu-2026",
    description: "The premier open source conference for Kubernetes and cloud native technologies. Connect with the community and learn about the latest innovations.",
    overview: "KubeCon + CloudNativeCon Europe 2026 is the largest gathering of Kubernetes and cloud native technology enthusiasts in Europe.",
    image: "/images/event2.png",
    venue: "Messe Wien",
    location: "Vienna, Austria",
    date: "2026-03-18",
    time: "10:00 AM",
    mode: "hybrid",
    audience: "DevOps Engineers, SREs, Cloud Architects",
    agenda: [
      "10:00 - Opening Keynote",
      "11:00 - Kubernetes 1.30: What's New",
      "12:00 - Container Security Best Practices",
      "13:00 - Lunch",
      "14:30 - Service Mesh Deep Dive",
      "16:00 - Cloud Native CI/CD",
      "17:30 - Networking Reception"
    ],
    organizer: "Cloud Native Computing Foundation",
    tags: ["Kubernetes", "DevOps", "Cloud", "Containers"]
  },
  {
    title: "AWS re:Invent 2025",
    slug: "aws-reinvent-2025",
    description: "The world's largest cloud computing conference. Discover new AWS services, learn best practices, and get hands-on experience with AWS technologies.",
    overview: "AWS re:Invent is the annual gathering of the global cloud computing community. Join thousands of builders, developers, and IT professionals.",
    image: "/images/event3.png",
    venue: "Las Vegas Convention Center",
    location: "Las Vegas, NV, USA",
    date: "2025-12-01",
    time: "08:30 AM",
    mode: "offline",
    audience: "Cloud Engineers, Developers, IT Professionals",
    agenda: [
      "08:30 - Registration",
      "09:00 - Keynote: AWS Innovation",
      "10:30 - Breakout Sessions",
      "12:00 - Lunch",
      "13:30 - Hands-on Labs",
      "15:00 - Architecture Deep Dives",
      "16:30 - Partner Expo",
      "18:00 - Evening Reception"
    ],
    organizer: "Amazon Web Services",
    tags: ["AWS", "Cloud", "DevOps", "Infrastructure"]
  },
  {
    title: "Next.js Conf 2025",
    slug: "nextjs-conf-2025",
    description: "The official Next.js conference. Learn about the latest features, best practices, and connect with the Next.js team and community.",
    overview: "Next.js Conf brings together developers building with Next.js. Featuring talks from the Vercel team and community leaders.",
    image: "/images/event4.png",
    venue: "Los Angeles Convention Center",
    location: "Los Angeles, CA, USA (Hybrid)",
    date: "2025-11-12",
    time: "09:30 AM",
    mode: "hybrid",
    audience: "Next.js Developers, Full-stack Engineers",
    agenda: [
      "09:30 - Welcome & Opening",
      "10:00 - Next.js 15: What's New",
      "11:00 - Server Components Workshop",
      "12:00 - Lunch",
      "13:30 - Performance Optimization",
      "15:00 - App Router Best Practices",
      "16:30 - Community Showcase",
      "17:30 - Closing Keynote"
    ],
    organizer: "Vercel",
    tags: ["Next.js", "React", "Full-stack", "Web Development"]
  },
  {
    title: "Google Cloud Next 2026",
    slug: "google-cloud-next-2026",
    description: "Explore the latest Google Cloud innovations, learn from experts, and discover how to transform your business with cloud technology.",
    overview: "Google Cloud Next is the premier event for cloud computing. Join us to learn about AI, data analytics, and infrastructure solutions.",
    image: "/images/event5.png",
    venue: "San Jose Convention Center",
    location: "San Jose, CA, USA",
    date: "2026-04-07",
    time: "09:00 AM",
    mode: "offline",
    audience: "Cloud Architects, Data Engineers, Developers",
    agenda: [
      "09:00 - Registration",
      "10:00 - Keynote: Google Cloud Vision",
      "11:30 - AI & Machine Learning Sessions",
      "13:00 - Lunch",
      "14:30 - Data Analytics Workshops",
      "16:00 - Infrastructure & Security",
      "17:30 - Networking Event"
    ],
    organizer: "Google Cloud",
    tags: ["Google Cloud", "AI", "Data Analytics", "Cloud"]
  },
  {
    title: "ETHGlobal Hackathon: Paris 2026",
    slug: "ethglobal-paris-2026",
    description: "Join the Ethereum developer community for an intensive hackathon. Build innovative dApps, compete for prizes, and network with blockchain developers.",
    overview: "ETHGlobal Paris brings together the best Ethereum developers for a weekend of building, learning, and collaboration.",
    image: "/images/event6.png",
    venue: "Station F",
    location: "Paris, France",
    date: "2026-07-10",
    time: "10:00 AM",
    mode: "offline",
    audience: "Blockchain Developers, Web3 Enthusiasts",
    agenda: [
      "10:00 - Opening Ceremony",
      "11:00 - Team Formation",
      "12:00 - Hacking Begins",
      "13:00 - Lunch",
      "14:00 - Mentorship Sessions",
      "18:00 - Dinner",
      "20:00 - Late Night Hacking",
      "Next Day 10:00 - Project Submissions",
      "14:00 - Judging & Demos",
      "17:00 - Awards Ceremony"
    ],
    organizer: "ETHGlobal",
    tags: ["Ethereum", "Blockchain", "Web3", "Hackathon"]
  },
  {
    title: "Open Source Summit North America 2026",
    slug: "oss-na-2026",
    description: "The premier event for open source developers, technologists, and community leaders. Learn about the latest open source technologies and trends.",
    overview: "Open Source Summit brings together the open source community to collaborate, learn, and drive innovation forward.",
    image: "/images/events-full.png",
    venue: "Vancouver Convention Centre",
    location: "Vancouver, Canada",
    date: "2026-06-22",
    time: "09:00 AM",
    mode: "hybrid",
    audience: "Open Source Contributors, Developers, Maintainers",
    agenda: [
      "09:00 - Registration",
      "10:00 - Keynote: The State of Open Source",
      "11:30 - Community Leadership Track",
      "13:00 - Lunch",
      "14:30 - Technical Deep Dives",
      "16:00 - Contributor Workshop",
      "17:30 - Open Source Awards"
    ],
    organizer: "The Linux Foundation",
    tags: ["Open Source", "Linux", "Community", "Development"]
  }
];

async function seedEvents() {
  try {
    console.log('Connecting to database...');
    await connectDB();
    console.log('Connected to database successfully!');

    // Clear existing events (optional - comment out if you want to keep existing data)
    console.log('Clearing existing events...');
    await Event.deleteMany({});
    console.log('Existing events cleared.');

    // Insert new events
    console.log('Inserting events...');
    const createdEvents = await Event.insertMany(eventsData);
    console.log(`Successfully created ${createdEvents.length} events!`);

    // Display created events
    console.log('\nCreated events:');
    createdEvents.forEach((event, index) => {
      console.log(`${index + 1}. ${event.title} (${event.slug})`);
    });

    console.log('\n✅ Database seeding completed successfully!');
    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding database:', error);
    process.exit(1);
  }
}

// Run the seed function
seedEvents();

