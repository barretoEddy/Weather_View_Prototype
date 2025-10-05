import { AddClothingForm } from "../AddClothingForm";

export default function AddClothingFormExample() {
  return (
    <div className="p-8 max-w-md">
      <AddClothingForm onAdd={(item) => console.log("Add clothing:", item)} />
    </div>
  );
}
