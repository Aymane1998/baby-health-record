import MyCard from "@/components/myComponents/MyCard";
import { Syringe, UsersRound , PlusCircle} from "lucide-react";
import { Button } from "@/components/ui/button";

export default function PatientsPage() {
    return (
        <main className="min-h-screen bg-background p-8">
  
        <div className="mx-auto max-w-7xl">
  
          <div className="mb-8 flex items-center justify-between">
  
            <div>
              <h1 className="text-4xl font-bold tracking-tight">
                Baby Health Dashboard
              </h1>
  
              <p className="text-muted-foreground mt-2">
                Manage patients and vaccines
              </p>
            </div>
            <Button className="cursor-pointer gap-2 mt-10">
                <PlusCircle className="h-4 w-4 " />
                Add Patient
            </Button>
          </div>
  
        </div>
        <div className="grid gap-6 md:grid-cols-2">
            <MyCard title="Patients" description="List of all patients" count={12} icon={<UsersRound className="h-6 w-6" />}/>
            <MyCard title="Vaccines" description="List of all vaccines" count={10} icon={<Syringe className="h-6 w-6" />}/> 
           
        </div>
        
      </main>
    );
  }