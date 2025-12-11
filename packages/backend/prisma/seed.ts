import { PrismaClient } from "./generated/client/index.js";

const prisma = new PrismaClient();

async function main() {
  console.log("Starting database seed...");

  // Clear existing data in order (respecting foreign keys)
  await prisma.adminLog.deleteMany();
  await prisma.message.deleteMany();
  await prisma.listing.deleteMany();
  await prisma.category.deleteMany();
  await prisma.user.deleteMany();

  console.log("Cleared existing data");

  // Create default categories
  const categories = await Promise.all([
    prisma.category.create({
      data: {
        name: "Immobilier",
        slug: "immobilier",
        description: "Maisons, appartements, terrains",
        color: "#FF6B6B",
        icon: "🏠",
      },
    }),
    prisma.category.create({
      data: {
        name: "Véhicules",
        slug: "vehicules",
        description: "Voitures, motos, vélos, bateaux",
        color: "#4ECDC4",
        icon: "🚗",
      },
    }),
    prisma.category.create({
      data: {
        name: "Électronique",
        slug: "electronique",
        description: "Téléphones, ordinateurs, appareils électroniques",
        color: "#95E1D3",
        icon: "💻",
      },
    }),
    prisma.category.create({
      data: {
        name: "Mode & Accessoires",
        slug: "mode-accessoires",
        description: "Vêtements, chaussures, sacs, accessoires",
        color: "#F38181",
        icon: "👗",
      },
    }),
    prisma.category.create({
      data: {
        name: "Meubles",
        slug: "meubles",
        description: "Meubles et décoration d'intérieur",
        color: "#AA96DA",
        icon: "🛋️",
      },
    }),
    prisma.category.create({
      data: {
        name: "Loisirs & Divertissement",
        slug: "loisirs-divertissement",
        description: "Livres, jeux, sports, musique",
        color: "#FCBAD3",
        icon: "🎮",
      },
    }),
    prisma.category.create({
      data: {
        name: "Services",
        slug: "services",
        description: "Services professionnels et personnels",
        color: "#A8D8EA",
        icon: "🔧",
      },
    }),
    prisma.category.create({
      data: {
        name: "Emploi",
        slug: "emploi",
        description: "Offres et demandes d'emploi",
        color: "#AA96DA",
        icon: "💼",
      },
    }),
  ]);

  console.log(`Created ${categories.length} categories`);

  // Create sample users
  const adminUser = await prisma.user.create({
    data: {
      email: "admin@lemanique.ch",
      username: "admin",
      passwordHash: "$2a$10$YourHashedPasswordHere", // In real app, use proper hashing
      firstName: "Admin",
      lastName: "User",
      role: "ADMIN",
      isActive: true,
      isVerified: true,
      phone: "+41223334455",
    },
  });

  const sellerUser = await prisma.user.create({
    data: {
      email: "seller@lemanique.ch",
      username: "marie_seller",
      passwordHash: "$2a$10$YourHashedPasswordHere",
      firstName: "Marie",
      lastName: "Dupont",
      role: "SELLER",
      isActive: true,
      isVerified: true,
      phone: "+41798765432",
      bio: "Vendeur de biens de qualité à Genève",
      sellerRating: 4.8,
      sellerReviewCount: 24,
    },
  });

  const buyerUser = await prisma.user.create({
    data: {
      email: "buyer@lemanique.ch",
      username: "jean_buyer",
      passwordHash: "$2a$10$YourHashedPasswordHere",
      firstName: "Jean",
      lastName: "Martin",
      role: "BUYER",
      isActive: true,
      isVerified: true,
      phone: "+41791234567",
      bio: "Acheteur actif à la recherche de bonnes affaires",
      buyerRating: 4.9,
      buyerReviewCount: 15,
    },
  });

  console.log("Created sample users");

  // Create sample listings with Lémanique region details
  const lemaniqueCities = [
    { city: "Genève", canton: "GE", postalCode: "1200", lat: 46.202, lng: 6.1431 },
    { city: "Lausanne", canton: "VD", postalCode: "1000", lat: 46.5197, lng: 6.6323 },
    { city: "Montreux", canton: "VD", postalCode: "1820", lat: 46.431, lng: 6.9108 },
    { city: "Vevey", canton: "VD", postalCode: "1800", lat: 46.4612, lng: 6.8415 },
    { city: "Nyon", canton: "VD", postalCode: "1260", lat: 46.3827, lng: 6.2378 },
    { city: "Morges", canton: "VD", postalCode: "1110", lat: 46.5086, lng: 6.5039 },
    { city: "Thonon-les-Bains", canton: "FR", postalCode: "74200", lat: 46.3733, lng: 6.4834 },
  ];

  const listings = [];
  for (let i = 0; i < 12; i++) {
    const location = lemaniqueCities[i % lemaniqueCities.length];
    const categoryIndex = i % categories.length;

    const listing = await prisma.listing.create({
      data: {
        title: `Sample Listing ${i + 1} - ${location.city}`,
        description: `Description for sample listing ${i + 1} located in ${location.city}. This is a quality item available for purchase.`,
        slug: `listing-${i + 1}-${location.city.toLowerCase()}`,
        status: i < 8 ? "ACTIVE" : i < 10 ? "DRAFT" : "SOLD",
        price: Math.floor(Math.random() * 5000) + 100,
        currency: "CHF",
        originalPrice: Math.floor(Math.random() * 6000) + 500,
        discount: Math.floor(Math.random() * 30),
        city: location.city,
        canton: location.canton,
        postalCode: location.postalCode,
        latitude: location.lat + (Math.random() - 0.5) * 0.1,
        longitude: location.lng + (Math.random() - 0.5) * 0.1,
        condition: ["new", "like-new", "used", "fair"][i % 4],
        tags: ["lemanique", location.city.toLowerCase(), categories[categoryIndex].slug],
        isFeatured: i < 3,
        viewCount: Math.floor(Math.random() * 500),
        publishedAt: i < 8 ? new Date() : null,
        sellerId: sellerUser.id,
        categoryId: categories[categoryIndex].id,
      },
    });
    listings.push(listing);
  }

  console.log(`Created ${listings.length} sample listings`);

  // Create sample messages
  const messages = await Promise.all([
    prisma.message.create({
      data: {
        content: "Bonjour, est-ce que cet article est toujours disponible?",
        status: "UNREAD",
        senderId: buyerUser.id,
        recipientId: sellerUser.id,
        listingId: listings[0].id,
      },
    }),
    prisma.message.create({
      data: {
        content: "Oui, il est toujours disponible. Vous pouvez venir le voir?",
        status: "READ",
        senderId: sellerUser.id,
        recipientId: buyerUser.id,
        listingId: listings[0].id,
      },
    }),
  ]);

  console.log(`Created ${messages.length} sample messages`);

  // Create sample admin log
  await prisma.adminLog.create({
    data: {
      action: "LISTING_CREATED",
      description: "Sample listing created",
      targetType: "listing",
      targetId: listings[0].id,
      adminId: adminUser.id,
      changes: {
        status: "DRAFT",
        title: listings[0].title,
      },
    },
  });

  console.log("Database seeding completed successfully!");
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });
