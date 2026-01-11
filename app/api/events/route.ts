import {NextRequest, NextResponse} from 'next/server';
import connetDB from "@/lib/mongodb";

export async function POST(req: NextRequest) {
    try {
        await connetDB();
        const formData = await req.formData();
        let event;
        try{
            event = Object.fromEntries(formData.entries());
        } catch(e){
            return  NextResponse.json({status: 400, message: 'Invalid Json data format.'});
        }
        const file = formData.get('image') as File;
        if (!file) {
            return  NextResponse.json({status: 400, message: 'Image file is required.'},
                {status: 400});
        }
        const arrayBuffer = await file.arrayBuffer();
        const buffer = Buffer.from( arrayBuffer);

        const uploadResult = await new Promise((resolve, reject) => {
            cloudinary.uploader.upload_stream({resoure_type: 'image', folder: 'DevEvent'}, (error, resultsdata) => {
                if(error) return reject(error);
                resolve(results);
            }).end(buffer);

        });


        const createdEvent = await Event.create(event);
    } catch (error) {
        console.log(error);
        return NextResponse.json(
            { message: 'Something went wrong.',
            error: error instanceof Error ? error.message : 'Unknown'
            },
            {status: 400}
        );
    }
}
