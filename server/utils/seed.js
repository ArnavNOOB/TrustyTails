const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('../models/User');
const Pet = require('../models/Pet');
const Service = require('../models/Service');
const Booking = require('../models/Booking');
const Conversation = require('../models/Conversation');
const Message = require('../models/Message');
const Review = require('../models/Review');
const Notification = require('../models/Notification');

dotenv.config({ path: __dirname + '/../.env' });

const seedDatabase = async () => {
  try {
    const mongoUri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/trustytails';
    console.log(`Connecting to MongoDB at ${mongoUri}...`);
    await mongoose.connect(mongoUri);

    console.log('Clearing existing data...');
    await User.deleteMany({});
    await Pet.deleteMany({});
    await Service.deleteMany({});
    await Booking.deleteMany({});
    await Conversation.deleteMany({});
    await Message.deleteMany({});
    await Review.deleteMany({});
    await Notification.deleteMany({});

    console.log('Creating demo users...');

    // 1. Demo Pet Owner
    const owner = await User.create({
      name: 'Sarah Jenkins',
      email: 'owner@trustytails.com',
      password: 'password123',
      phone: '+1 (555) 234-5678',
      role: 'owner',
      city: 'New York',
      location: 'Manhattan, New York',
      profileImage: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=400',
      introduction: 'Loving dog & cat parent who travels often for business conferences. Looking for attentive caretakers who treat pets like royalty!'
    });

    // 2. Primary Demo Caretaker
    const caretakerDavid = await User.create({
      name: 'David Miller',
      email: 'caretaker@trustytails.com',
      password: 'password123',
      phone: '+1 (555) 876-5432',
      role: 'caretaker',
      city: 'New York',
      location: 'Brooklyn, New York',
      profileImage: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=400',
      introduction: 'Certified veterinary assistant and professional pet sitter with 6+ years of hands-on experience. I have a spacious apartment with access to a safe private dog run and 24/7 care.',
      experience: '6+ years',
      acceptedPetTypes: ['Dog', 'Cat'],
      availabilityStatus: 'Available',
      hourlyRate: 25,
      dailyRate: 65,
      averageRating: 4.9,
      reviewCount: 28
    });

    // 3. Additional Caretakers for rich marketplace
    const caretakerElena = await User.create({
      name: 'Elena Rostova',
      email: 'elena@trustytails.com',
      password: 'password123',
      phone: '+1 (555) 345-6789',
      role: 'caretaker',
      city: 'San Francisco',
      location: 'Mission District, San Francisco',
      profileImage: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=400',
      introduction: 'Feline specialist and canine lover. I hold pet CPR certification and specialize in soothing anxious pets and administering prescribed medications.',
      experience: '4 years',
      acceptedPetTypes: ['Dog', 'Cat', 'Other'],
      availabilityStatus: 'Available',
      hourlyRate: 30,
      dailyRate: 75,
      averageRating: 5.0,
      reviewCount: 19
    });

    const caretakerMarcus = await User.create({
      name: 'Marcus Vance',
      email: 'marcus@trustytails.com',
      password: 'password123',
      phone: '+1 (555) 456-7890',
      role: 'caretaker',
      city: 'Austin',
      location: 'South Congress, Austin',
      profileImage: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=400',
      introduction: 'Former dog trainer and avid hiker. If your pup loves agility, active outdoor walks, and fun playtime, they will have a blast with me!',
      experience: '7 years',
      acceptedPetTypes: ['Dog'],
      availabilityStatus: 'Available',
      hourlyRate: 22,
      dailyRate: 55,
      averageRating: 4.8,
      reviewCount: 34
    });

    const caretakerChloe = await User.create({
      name: 'Chloe Chen',
      email: 'chloe@trustytails.com',
      password: 'password123',
      phone: '+1 (555) 567-8901',
      role: 'caretaker',
      city: 'Seattle',
      location: 'Capitol Hill, Seattle',
      profileImage: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=400',
      introduction: 'Remote software engineer and lifelong animal enthusiast. Since I work from home 100% of the time, your pets will never be left alone.',
      experience: '5 years',
      acceptedPetTypes: ['Dog', 'Cat', 'Other'],
      availabilityStatus: 'Available',
      hourlyRate: 28,
      dailyRate: 70,
      averageRating: 4.9,
      reviewCount: 22
    });

    console.log('Creating demo pets...');
    const petBarnaby = await Pet.create({
      ownerId: owner._id,
      name: 'Barnaby',
      type: 'Dog',
      breed: 'Golden Retriever',
      age: 3,
      gender: 'Male',
      weight: '31 kg',
      specialRequirements: 'Needs high-fiber kibble, loves playing fetch in the park, gets scared during thunderstorms.',
      medicalInformation: 'Fully healthy, up to date on all annual vaccines and monthly flea prevention.',
      vaccinationDetails: 'Rabies, DHPP, Bordetella (Valid through Nov 2027)',
      image: 'https://images.unsplash.com/photo-1552053831-71594a27632d?auto=format&fit=crop&q=80&w=600'
    });

    const petLuna = await Pet.create({
      ownerId: owner._id,
      name: 'Luna',
      type: 'Cat',
      breed: 'British Shorthair',
      age: 2,
      gender: 'Female',
      weight: '4.5 kg',
      specialRequirements: 'Indoor only. Sensitive stomach, strictly wet food twice daily at 8am and 7pm.',
      medicalInformation: 'Mild allergies. Needs probiotic drops mixed with evening meal.',
      vaccinationDetails: 'FVRCP, Rabies (Valid through Jan 2027)',
      image: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&q=80&w=600'
    });

    const petMochi = await Pet.create({
      ownerId: owner._id,
      name: 'Mochi',
      type: 'Dog',
      breed: 'French Bulldog',
      age: 4,
      gender: 'Male',
      weight: '11 kg',
      specialRequirements: 'Short walks only (cannot overheat). Needs wrinkles cleaned daily with hypoallergenic wipe.',
      medicalInformation: 'None. Healthy and energetic.',
      vaccinationDetails: 'Core vaccines up to date (Valid through Mar 2027)',
      image: 'https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?auto=format&fit=crop&q=80&w=600'
    });

    console.log('Creating services for caretakers...');
    // David's services
    const serviceSitting = await Service.create({
      caretakerId: caretakerDavid._id,
      title: 'Pet Sitting',
      description: 'Full day attentive in-home pet sitting with frequent photos, play sessions, feeding, and tender loving care.',
      price: 65,
      pricingUnit: 'per day',
      supportedPetTypes: ['Dog', 'Cat']
    });

    const serviceWalking = await Service.create({
      caretakerId: caretakerDavid._id,
      title: 'Dog Walking',
      description: 'Energetic outdoor walk, hydration check, and exercise around the local park (45-60 minutes).',
      price: 25,
      pricingUnit: 'per hour',
      supportedPetTypes: ['Dog']
    });

    const serviceOvernight = await Service.create({
      caretakerId: caretakerDavid._id,
      title: 'Overnight Pet Care',
      description: '24-hour overnight stay at my pet-proofed home with comfy bedding, garden access, and constant companionship.',
      price: 80,
      pricingUnit: 'per day',
      supportedPetTypes: ['Dog', 'Cat']
    });

    const serviceDaycare = await Service.create({
      caretakerId: caretakerDavid._id,
      title: 'Day Care',
      description: 'Supervised daytime care from 8am to 6pm with structured play, nap times, and social hours.',
      price: 45,
      pricingUnit: 'per day',
      supportedPetTypes: ['Dog', 'Cat']
    });

    // Elena's services
    await Service.create([
      {
        caretakerId: caretakerElena._id,
        title: 'Special Needs Pet Care',
        description: 'Certified medical administration, gentle care, sub-Q fluids, and low-stress environment for sensitive pets.',
        price: 85,
        pricingUnit: 'per day',
        supportedPetTypes: ['Dog', 'Cat', 'Other']
      },
      {
        caretakerId: caretakerElena._id,
        title: 'Pet Sitting',
        description: 'Quiet, premium home sitting for cats and calm dogs.',
        price: 75,
        pricingUnit: 'per day',
        supportedPetTypes: ['Dog', 'Cat']
      }
    ]);

    // Marcus's services
    await Service.create([
      {
        caretakerId: caretakerMarcus._id,
        title: 'Dog Walking',
        description: 'High energy park trail walk and structured agility training.',
        price: 22,
        pricingUnit: 'per hour',
        supportedPetTypes: ['Dog']
      },
      {
        caretakerId: caretakerMarcus._id,
        title: 'Day Care',
        description: 'Full day pack play in private fenced 1-acre dog yard.',
        price: 55,
        pricingUnit: 'per day',
        supportedPetTypes: ['Dog']
      }
    ]);

    // Chloe's services
    await Service.create([
      {
        caretakerId: caretakerChloe._id,
        title: 'Overnight Pet Care',
        description: 'Cozy apartment overnight care with work-from-home companionship.',
        price: 70,
        pricingUnit: 'per day',
        supportedPetTypes: ['Dog', 'Cat', 'Other']
      },
      {
        caretakerId: caretakerChloe._id,
        title: 'Feeding and Basic Care',
        description: 'Drop-in visits for fresh water, meals, litter cleaning, and 30 mins playtime.',
        price: 28,
        pricingUnit: 'per hour',
        supportedPetTypes: ['Dog', 'Cat', 'Other']
      }
    ]);

    console.log('Creating demo bookings...');
    // 1. Completed booking with review
    const pastStart = new Date(Date.now() - 10 * 24 * 60 * 60 * 1000);
    const pastEnd = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000);
    const completedBooking = await Booking.create({
      ownerId: owner._id,
      caretakerId: caretakerDavid._id,
      petId: petBarnaby._id,
      serviceId: serviceSitting._id,
      startDate: pastStart,
      endDate: pastEnd,
      startTime: '09:00 AM',
      endTime: '06:00 PM',
      totalAmount: 195,
      instructions: 'Please take Barnaby to Prospect Park for his morning run. He likes having his ball fetched.',
      specialCareRequirements: 'Ensure fresh water after running.',
      status: 'Completed'
    });

    // Review for completed booking
    await Review.create({
      bookingId: completedBooking._id,
      ownerId: owner._id,
      caretakerId: caretakerDavid._id,
      rating: 5,
      comment: 'David was fantastic with Barnaby! Sent photo updates every few hours and Barnaby came home completely happy and well-exercised. Will definitely rebook.'
    });

    // 2. Pending booking request (demonstrating caretaker request acceptance)
    const futureStart1 = new Date(Date.now() + 3 * 24 * 60 * 60 * 1000);
    const futureEnd1 = new Date(Date.now() + 5 * 24 * 60 * 60 * 1000);
    const pendingBooking = await Booking.create({
      ownerId: owner._id,
      caretakerId: caretakerDavid._id,
      petId: petLuna._id,
      serviceId: serviceSitting._id,
      startDate: futureStart1,
      endDate: futureEnd1,
      startTime: '10:00 AM',
      endTime: '05:00 PM',
      totalAmount: 130,
      instructions: 'Going out of town for a weekend conference. Luna needs her medicine drops in the evening.',
      specialCareRequirements: 'Probiotic drops with wet food at 7pm.',
      status: 'Pending'
    });

    // 3. Confirmed booking
    const futureStart2 = new Date(Date.now() + 10 * 24 * 60 * 60 * 1000);
    const futureEnd2 = new Date(Date.now() + 12 * 24 * 60 * 60 * 1000);
    await Booking.create({
      ownerId: owner._id,
      caretakerId: caretakerDavid._id,
      petId: petMochi._id,
      serviceId: serviceWalking._id,
      startDate: futureStart2,
      endDate: futureEnd2,
      startTime: '08:00 AM',
      endTime: '09:30 AM',
      totalAmount: 100,
      instructions: 'Morning brisk walk. Avoid hot asphalt.',
      specialCareRequirements: 'Clean facial folds afterwards.',
      status: 'Confirmed'
    });

    console.log('Creating demo conversation and messages...');
    const conversation = await Conversation.create({
      participants: [owner._id, caretakerDavid._id],
      lastMessageText: "Sounds perfect! Looking forward to looking after Barnaby and Luna.",
      lastMessageSender: caretakerDavid._id,
      lastMessageAt: new Date(Date.now() - 3600 * 1000)
    });

    const msg1 = await Message.create({
      conversationId: conversation._id,
      senderId: owner._id,
      receiverId: caretakerDavid._id,
      content: "Hi David! I saw your profile and reviews. Are you free to watch Barnaby next weekend?",
      readStatus: true,
      createdAt: new Date(Date.now() - 7200 * 1000)
    });

    const msg2 = await Message.create({
      conversationId: conversation._id,
      senderId: caretakerDavid._id,
      receiverId: owner._id,
      content: "Hello Sarah! Absolutely, I'd love to! I have plenty of availability and the park is right around the corner.",
      readStatus: true,
      createdAt: new Date(Date.now() - 5400 * 1000)
    });

    const msg3 = await Message.create({
      conversationId: conversation._id,
      senderId: owner._id,
      receiverId: caretakerDavid._id,
      content: "Great! I just submitted the booking request with all details and medical info. Let me know if you need any additional supplies.",
      readStatus: true,
      createdAt: new Date(Date.now() - 4000 * 1000)
    });

    const msg4 = await Message.create({
      conversationId: conversation._id,
      senderId: caretakerDavid._id,
      receiverId: owner._id,
      content: "Sounds perfect! Looking forward to looking after Barnaby and Luna.",
      readStatus: true,
      createdAt: new Date(Date.now() - 3600 * 1000)
    });

    conversation.lastMessage = msg4._id;
    await conversation.save();

    console.log('Creating sample notifications...');
    await Notification.create([
      {
        userId: caretakerDavid._id,
        title: 'New Booking Request',
        message: 'Sarah Jenkins requested Pet Sitting for Luna (2 days).',
        type: 'booking_request',
        relatedId: pendingBooking._id,
        readStatus: false
      },
      {
        userId: caretakerDavid._id,
        title: 'New 5-Star Review!',
        message: 'Sarah Jenkins left a 5-star review for Barnaby\'s stay.',
        type: 'review',
        readStatus: true
      },
      {
        userId: owner._id,
        title: 'Booking Confirmed!',
        message: 'David Miller confirmed your Dog Walking booking for Mochi.',
        type: 'booking_status',
        readStatus: false
      }
    ]);

    console.log('=============================================');
    console.log('Database seeded successfully!');
    console.log('Demo Accounts:');
    console.log('  Owner:     email: owner@trustytails.com     password: password123');
    console.log('  Caretaker: email: caretaker@trustytails.com password: password123');
    console.log('=============================================');

    await mongoose.connection.close();
    process.exit(0);
  } catch (err) {
    console.error('Seeding error:', err);
    process.exit(1);
  }
};

seedDatabase();
