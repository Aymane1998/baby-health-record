import MyCard from "@/components/myComponents/MyCard";
import { Syringe, UsersRound, PlusCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import DataTable from "@/components/myComponents/DataTable";
import { useQuery } from "@tanstack/react-query";
import { getPatients } from "@/services/patientsApi";
import { Spinner } from "@/components/ui/spinner";
import dayjs from "dayjs";

export default function PatientsPage() {
  const {
    data: patients = [],
    isLoading,
    isError,
  } = useQuery({
    queryKey: ["patients"],
    queryFn: getPatients,
  });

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
        <MyCard
          title="Patients"
          description="List of all patients"
          count={patients ? patients.length : 0}
          icon={<UsersRound className="h-6 w-6" />}
        />
        <MyCard
          title="Vaccines"
          description="List of all vaccines"
          count={10}
          icon={<Syringe className="h-6 w-6" />}
        />
      </div>
      <div className="mt-8">
        {isLoading && (
          <div className="flex justify-center py-10">
            <Spinner />
          </div>
        )}

        {isError && !isLoading && (
          <div className="rounded-2xl border border-red-200 bg-red-50 p-6">
            <p className="font-semibold text-red-700">
              Failed to load patients
            </p>
            <p className="mt-1 text-sm text-red-600">
              Please check that the backend server is running.
            </p>
          </div>
        )}

        {!isLoading && !isError && patients.length === 0 && (
          <div className="rounded-2xl border bg-white p-8 text-center shadow-sm">
            <p className="text-lg font-semibold">No patients found</p>
            <p className="mt-2 text-sm text-muted-foreground">
              Start by adding your first patient.
            </p>
          </div>
        )}

        {!isLoading && !isError && patients.length > 0 && (
          <DataTable
            columns={[
              { key: "first_name", label: "First Name" },
              { key: "last_name", label: "Last Name" },
              {
                key: "birth_date",
                label: "Birth Date",
                render: (patient) =>
                  dayjs(patient.birth_date).format("DD - MM - YYYY"),
              },
              {
                key: "actions",
                label: "Actions",
                render: () => (
                  <Button
                    variant="outline"
                    size="sm"
                    className="cursor-pointer"
                  >
                    View details
                  </Button>
                ),
              },
            ]}
            data={patients}
          />
        )}
      </div>
    </main>
  );
}
