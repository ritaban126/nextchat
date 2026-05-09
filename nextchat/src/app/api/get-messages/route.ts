
import dbConnect from "@/lib/dbConnect";
import mongoose from "mongoose";
import UserModel from "@/model/User";
import { User } from "next-auth";
import { getServerSession } from "next-auth";
import { authOptions } from "../auth/[...nextauth]/options";


export async function GET(request: Request) {
  await dbConnect();

  const session = await getServerSession(authOptions);
  const _user = session?.user as User; // fixed type assertion

  if (!session || !_user) {
    return Response.json(
      { success: false, message: 'Not authenticated' },
      { status: 401 }
    );
  }

  const userId = new mongoose.Types.ObjectId(_user._id);

  try {
    const user = await UserModel.aggregate([
      { $match: { _id: userId } },
      {
        $project: {
          messages: {
            $sortArray: { input: '$messages', sortBy: { createdAt: -1 } }, // ✅ no $unwind, handles empty array
          },
        },
      },
    ]).exec();

    if (!user || user.length === 0) {
      return Response.json(
        { success: false, message: 'User not found' },
        { status: 404 }
      );
    }

    return Response.json(
      { success: true, messages: user[0].messages },
      { status: 200 }
    );
  } catch (error) {
    console.error('An unexpected error occurred:', error);
    return Response.json(
      { success: false, message: 'Internal server error' },
      { status: 500 }
    );
  }
}





