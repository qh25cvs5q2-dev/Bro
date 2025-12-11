import { CreateListingForm } from '../../../components/CreateListingForm';

export default function NewListingPage() {
  return (
    <div>
      <h1 className="pageTitle">Create listing</h1>
      <p className="muted">Your listing starts as a draft. You can submit it and publish from the detail page.</p>
      <CreateListingForm />
    </div>
  );
}
