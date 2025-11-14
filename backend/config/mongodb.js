import mongoose from "mongoose";

const connectDB = async () => {
	mongoose.connection.on('connected', () => console.log('Database Connected'))

	// If a full connection string is provided, use it as-is (works for Atlas and custom URIs)
	// Otherwise, fall back to local MongoDB with the default database name
	const connectionString = process.env.MONGODB_URI
		? process.env.MONGODB_URI
		: 'mongodb://127.0.0.1:27017/prescripto'

	await mongoose.connect(connectionString)
}

export default connectDB