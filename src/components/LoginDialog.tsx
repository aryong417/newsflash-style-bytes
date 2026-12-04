import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
interface LoginDialogProps { open: boolean; onOpenChange: (open: boolean) => void; }
const LoginDialog = ({ open, onOpenChange }: LoginDialogProps) => (
  <Dialog open={open} onOpenChange={onOpenChange}>
    <DialogContent className="sm:max-w-md">
      <DialogHeader>
        <DialogTitle>Portfolio demonstration</DialogTitle>
        <DialogDescription>This is a frontend design prototype. Accounts, subscriptions and payments are not connected, and this preview does not collect login details.</DialogDescription>
      </DialogHeader>
    </DialogContent>
  </Dialog>
);
export default LoginDialog;
