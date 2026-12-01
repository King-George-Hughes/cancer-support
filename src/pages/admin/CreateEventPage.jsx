import EventForm from "../../components/EventForm";
import AdminLayout from "../../layouts/AdminLayout";

const CreateEventPage = () => {
  return (
    <AdminLayout>
      <div className="mx-auto w-full max-w-3xl">
        <EventForm />
      </div>
    </AdminLayout>
  );
};

export default CreateEventPage;
