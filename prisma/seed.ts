import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
  console.log('Starting database seed...');

  // Create admin user
  const adminEmail = 'admin@vppre.com';
  const adminPassword = '@Abc123456';

  // Check if admin already exists
  const existingAdmin = await prisma.user.findUnique({
    where: { email: adminEmail }
  });

  if (existingAdmin) {
    console.log('Admin user already exists');
  } else {
    const hashedPassword = await bcrypt.hash(adminPassword, 10);

    const admin = await prisma.user.create({
      data: {
        name: 'Admin',
        email: adminEmail,
        password: hashedPassword,
        role: 'admin'
      }
    });

    console.log('Admin user created:', {
      email: admin.email,
      role: admin.role
    });
  }

  // Create sample user
  const userEmail = 'user@example.com';
  const existingUser = await prisma.user.findUnique({
    where: { email: userEmail }
  });

  if (!existingUser) {
    const hashedPassword = await bcrypt.hash('password123', 10);

    const user = await prisma.user.create({
      data: {
        name: 'John Doe',
        email: userEmail,
        password: hashedPassword,
        role: 'user'
      }
    });

    // Create sample energy assets for the user
    await prisma.energyAsset.createMany({
      data: [
        {
          userId: user.id,
          name: 'Solar Farm Alpha',
          type: 'solar',
          capacity: 500.0,
          location: 'California, USA',
          status: 'active',
          description: 'Large-scale solar installation'
        },
        {
          userId: user.id,
          name: 'Wind Turbine Beta',
          type: 'wind',
          capacity: 250.0,
          location: 'Texas, USA',
          status: 'active',
          description: 'Offshore wind turbine'
        }
      ]
    });

    console.log('Sample user created with energy assets');
  }

  console.log('Database seed completed!');
}

main()
  .catch((e) => {
    console.error('Error seeding database:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
