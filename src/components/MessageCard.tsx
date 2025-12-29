"use client";
import { ApiResponse } from "@/types/ApiResponse";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Button } from "./ui/button";
import { X } from "lucide-react";
//import { Message } from "@/model/User";
import { useToast } from "@/hooks/use-toast";
import axios from "axios";
import UserModel, { Message } from "@/model/User";

type MessageCardProps={
    message:Message;
    onMessageDelete: (messageId:string)=>void
}

const MessageCard = ({ message, onMessageDelete }: MessageCardProps) => {
  const { toast } = useToast();

  const handleDeleteConfirm = async () => {
    try {
      // Note: We are passing the message ID as part of the dynamic route
      const response = await axios.delete<ApiResponse>(`/api/delete-message/${message._id}`);

      if (response && response.data) {
        // Show a toast with the success message from the server
        toast({
          title: response.data.message,
        });

        // Call the onMessageDelete function to update the UI
        onMessageDelete(message._id );
      }
    } catch (error: any) {
      // Handle any errors during the delete operation
      toast({
        title: "Error deleting message",
        description: error.response?.data?.message || "An unexpected error occurred.",
        variant: "destructive",
      });
    }
  };

  return (
    <Card>
      <CardHeader>
      <CardTitle>Card Title</CardTitle>
        <AlertDialog>
          <AlertDialogTrigger asChild>
            <Button variant="destructive">
              <X className="w-5 h-5" />
            </Button>
          </AlertDialogTrigger>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
              <AlertDialogDescription>
                This action cannot be undone. This will permanently delete your message.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>Cancel</AlertDialogCancel>
              <AlertDialogAction onClick={handleDeleteConfirm}>Continue</AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
        <CardDescription>{message.content || "Card Description"}</CardDescription>
      </CardHeader>
      <CardContent>{/* Any additional content */}</CardContent>
    </Card>
  );
};

export default MessageCard;
