"use client";
import { toast } from "react-toastify";
import { Mail, Edit } from "lucide-react";
import {
    Button,
    Input,
    Label,
    Modal,
    Surface,
    TextArea,
    TextField,
} from "@heroui/react";
import { authClient } from "@/lib/auth-client";

const EditPage = ({ item }) => {

    const onSubmit = async (e) => {
        e.preventDefault();
        const formData = new FormData(e.target);
        const updatedTutor = Object.fromEntries(formData.entries());
        console.log("Updated Tutor Data:", updatedTutor);
   const  {data:tokenData} = await authClient.token()

        const res = await fetch(
            `https://backend-jet-ten-19.vercel.app/newbook/${item._id}`,
            {
                method: "PATCH",
                headers: {
                    "Content-Type": "application/json",
                     authorization: `Bearer ${tokenData?.token}`
                },
                body: JSON.stringify(updatedTutor),
            }
        );

        const data = await res.json();

        console.log(data);
           toast.success("Tutor Updated Successfully !");
             e.target.reset();
    };

    return (
        <Modal>
            {/* Trigger Button */}
            <Modal.Trigger>
                <button className="bg-gradient-to-r from-blue-500 to-indigo-600 text-white p-3 rounded-xl shadow-md hover:scale-105 hover:shadow-lg transition duration-300">
                    <Edit size={18} />
                </button>
            </Modal.Trigger>

            {/* Modal */}
            <Modal.Backdrop className="bg-black/40 backdrop-blur-sm">
                <Modal.Container placement="center">

                    {/* key add করা হয়েছে */}
                    <Modal.Dialog
                        key={item?._id}
                        className="w-full max-w-2xl rounded-[30px] overflow-hidden border border-gray-200 shadow-2xl bg-white"
                    >
                        <Modal.CloseTrigger />

                        {/* Header */}
                        <Modal.Header className="bg-gradient-to-r from-blue-600 to-indigo-600 px-6 py-5 text-white">
                            <div className="flex items-center gap-4">
                                <div className="bg-white/20 p-3 rounded-2xl">
                                    <Mail className="size-5" />
                                </div>

                                <div>
                                    <Modal.Heading className="text-2xl font-bold">
                                        Edit Tutor
                                    </Modal.Heading>

                                    <p className="text-sm text-blue-100">
                                        Update tutor information easily
                                    </p>
                                </div>
                            </div>
                        </Modal.Header>

                        {/* Body */}
                        <Modal.Body className="bg-slate-50 p-6 max-h-[75vh] overflow-y-auto">
                            <Surface
                                variant="default"
                                className="rounded-3xl bg-white shadow-sm border border-gray-100 p-5"
                            >
                                <form onSubmit={onSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-5">

                                    {/* Tutor Name */}
                                    <TextField defaultValue={item?.tutorName || ""}>
                                        <Label className="font-medium text-gray-700">
                                            Tutor Name
                                        </Label>
                                        <Input
                                            name="tutorName"

                                            placeholder="Tutor Name"
                                            className="rounded-xl"
                                        />
                                    </TextField>

                                    {/* Subject */}
                                    <TextField defaultValue={item?.subject || ""}>
                                        <Label className="font-medium text-gray-700">
                                            Subject
                                        </Label>
                                        <Input
                                            name="subject"

                                            placeholder="Subject"
                                            className="rounded-xl"
                                        />
                                    </TextField>

                                    {/* Photo URL */}
                                    <div className="md:col-span-2">
                                        <TextField defaultValue={item?.photo || ""}>
                                            <Label className="font-medium text-gray-700">
                                                Photo URL
                                            </Label>
                                            <Input
                                                name="photo"

                                                placeholder="Photo URL"
                                                className="rounded-xl"
                                            />
                                        </TextField>
                                    </div>

                                    {/* Institution */}
                                    <TextField defaultValue={item?.institution || ""}>
                                        <Label className="font-medium text-gray-700">
                                            Institution
                                        </Label>
                                        <Input
                                            name="institution"

                                            placeholder="Institution"
                                            className="rounded-xl"
                                        />
                                    </TextField>

                                    {/* Experience */}
                                    <TextField defaultValue={item?.experience || ""}>
                                        <Label className="font-medium text-gray-700">
                                            Experience
                                        </Label>
                                        <Input
                                            name="experience"

                                            placeholder="Experience"
                                            className="rounded-xl"
                                        />
                                    </TextField>

                                    {/* Location */}
                                    <TextField defaultValue={item?.location || ""}>
                                        <Label className="font-medium text-gray-700">
                                            Location
                                        </Label>
                                        <Input
                                            name="location"

                                            placeholder="Location"
                                            className="rounded-xl"
                                        />
                                    </TextField>

                                    {/* Hourly Fee */}
                                    <TextField defaultValue={item?.hourlyFee || ""}>
                                        <Label className="font-medium text-gray-700">
                                            Hourly Fee
                                        </Label>
                                        <Input
                                            type="number"
                                            name="hourlyFee"

                                            placeholder="Hourly Fee"
                                            className="rounded-xl"
                                        />
                                    </TextField>

                                    {/* Available Days */}
                                    <TextField defaultValue={item?.availableDays || ""}>
                                        <Label className="font-medium text-gray-700">
                                            Available Days
                                        </Label>
                                        <Input
                                            name="availableDays"

                                            placeholder="Available Days"
                                            className="rounded-xl"
                                        />
                                    </TextField>

                                    {/* Available Time */}
                                    <TextField defaultValue={item?.availableTime || ""}>
                                        <Label className="font-medium text-gray-700">
                                            Available Time
                                        </Label>
                                        <Input
                                            name="availableTime"

                                            placeholder="Available Time"
                                            className="rounded-xl"
                                        />
                                    </TextField>

                                    {/* Total Slot */}
                                    <TextField defaultValue={item?.totalSlot || ""}>
                                        <Label className="font-medium text-gray-700">
                                            Total Slot
                                        </Label>
                                        <Input
                                            type="number"
                                            name="totalSlot"

                                            placeholder="Total Slot"
                                            className="rounded-xl"
                                        />
                                    </TextField>

                                    {/* Session Date */}
                                    <TextField defaultValue={item?.sessionStartDate ? new Date(item.sessionStartDate).toISOString().split("T")[0] : ""}>
                                        <Label className="font-medium text-gray-700">
                                            Session Start Date
                                        </Label>
                                        <Input
                                            type="date"
                                            name="sessionStartDate"

                                            className="rounded-xl"
                                        />
                                    </TextField>

                                    {/* Teaching Mode */}
                                    <TextField defaultValue={item?.teachingMode || ""}>
                                        <Label className="font-medium text-gray-700">
                                            Teaching Mode
                                        </Label>
                                        <Input
                                            name="teachingMode"

                                            placeholder="Teaching Mode"
                                            className="rounded-xl"
                                        />
                                    </TextField>

                                    {/* Description */}
                                    <div className="md:col-span-2">
                                        <Label className="font-medium text-gray-700 mb-2 block">
                                            Description
                                        </Label>

                                        <TextArea defaultValue={item?.description || ""}
                                            name="description"

                                            placeholder="Write description..."
                                            rows={4}
                                            className="rounded-2xl"
                                        />
                                    </div>

                                    <Modal.Footer className="bg-white border-t border-gray-100 px-6 py-4 flex justify-end gap-3">
                                        <Button
                                            slot="close"
                                            variant="secondary"
                                            className="rounded-xl px-5"
                                        >
                                            Cancel
                                        </Button>

                                        <Button
                                            type="submit"
                                            className="rounded-xl px-5 bg-gradient-to-r from-blue-600 to-indigo-600 text-white hover:opacity-90"
                                        >
                                            Update Tutor
                                        </Button>
                                    </Modal.Footer>
                                </form>
                            </Surface>
                        </Modal.Body>

                        {/* Footer */}


                    </Modal.Dialog>
                </Modal.Container>
            </Modal.Backdrop>
        </Modal>
    );
};

export default EditPage;