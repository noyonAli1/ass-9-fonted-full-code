
"use client";

import { authClient } from "@/lib/auth-client";
import { TrashBin } from "@gravity-ui/icons";
import { AlertDialog, Button } from "@heroui/react";
import { FaTrash } from "react-icons/fa";
import { toast } from "react-toastify";
const DeletePage = ({ item }) => {
    const handelDelete = async (e) => {
const  {data:tokenData} = await authClient.token() 
        const res = await fetch(`https://backend-jet-ten-19.vercel.app/newbook/${item._id}`,
            {
                method: "DELETE",
                headers: {
                    "Content-Type": "application/json",
                     authorization: `Bearer ${tokenData?.token}`
                }
            });
        const data = await res.json();

        console.log(data);
        toast.success("Tutor Deleted Successfully !");
    
    };

    return (
        <AlertDialog>
            <AlertDialog.Trigger className="group border border-red-300 flex items-center gap-3 rounded-2xl bg-surface p-4 shadow-xs select-none hover:bg-surface-secondary">
                <button className="bg-red-100  text-red-600  rounded-lg hover:scale-105 transition">
                    <FaTrash />
                </button>
            </AlertDialog.Trigger>
            <AlertDialog.Backdrop>
                <AlertDialog.Container>
                    <AlertDialog.Dialog className="sm:max-w-[400px]">
                        <AlertDialog.CloseTrigger />
                        <AlertDialog.Header>
                            <AlertDialog.Icon status="danger">
                                <TrashBin className="size-5" />
                            </AlertDialog.Icon>
                            <AlertDialog.Heading>Delete this Tutor?</AlertDialog.Heading>
                        </AlertDialog.Header>
                        <AlertDialog.Body>
                            Are you sure you want to delete {item.tutorName}? This action cannot be undone.
                        </AlertDialog.Body>
                        <AlertDialog.Footer>
                            <Button slot="close" variant="tertiary">
                                Cancel
                            </Button>
                            <Button slot="close" variant="danger" onClick={handelDelete}>
                                Delete Tutor
                            </Button>
                        </AlertDialog.Footer>
                    </AlertDialog.Dialog>
                </AlertDialog.Container>
            </AlertDialog.Backdrop>
        </AlertDialog>
    );
};

export default DeletePage;