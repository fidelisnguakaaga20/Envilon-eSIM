import React, { useMemo, useState } from "react";
import type { Device } from "../../types/Device";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "../ui/dialog";
import { Button } from "../ui/button";
import { ErrorMessage, Field, Form, Formik } from "formik";
import * as Yup from "yup";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import Plus from "../icon/Plus";
import { DEVICES } from "../../hooks/devices"; 

interface AddDeviceDialogProps {
  onAddDevice: (device: Omit<Device, "id">) => void;
}

interface FormValues {
  name: string;
  type: string;
  model: string;
  os: string;
  status: "Active" | "Inactive";
}

const initialValues: FormValues = {
  name: "",
  type: "",
  model: "",
  os: "",
  status: "Active",
};

const validationSchema = Yup.object().shape({
  name: Yup.string()
    .min(2, "Device name must be at least 2 characters")
    .max(80, "Device name must be less than 80 characters")
    .required("Device name is required"),

  type: Yup.string()
    .oneOf(["Mobile", "Laptop", "Tablet", "Desktop", "Watch"], "Please select a valid device type")
    .required("Device type is required"),

  model: Yup.string().max(100, "Model name must be less than 100 characters").optional(),
  os: Yup.string().max(50, "OS name must be less than 50 characters").optional(),

  status: Yup.string()
    .oneOf(["Active", "Inactive"], "Please select a valid status")
    .required("Status is required"),
});

// catalog uses: phone | tablet | watch
const catalogTypeToFormType = (t: string): FormValues["type"] => {
  if (t === "phone") return "Mobile";
  if (t === "tablet") return "Tablet";
  if (t === "watch") return "Watch";
  return "Mobile";
};

const formTypeToCatalogType = (t: string) => {
  if (t === "Mobile") return "phone";
  if (t === "Tablet") return "tablet";
  if (t === "Watch") return "watch";
  return null; // Laptop/Desktop not in your catalog type
};

const deviceLabel = (d: any) => `${d.brand} ${d.family} ${d.model}`;

// find exact match from typed label
const findCatalogDeviceByLabel = (label: string) => {
  const v = label.trim().toLowerCase();
  if (!v) return null;
  return DEVICES.find((d) => deviceLabel(d).toLowerCase() === v) ?? null;
};

const AddDeviceDialog = ({ onAddDevice }: AddDeviceDialogProps) => {
  const [open, setOpen] = useState(false);

  const handleSubmit = (values: FormValues, { resetForm }: { resetForm: () => void }) => {
    onAddDevice({
      name: values.name,
      type: values.type,
      model: values.model || undefined,
      os: values.os || undefined,
      status: values.status,
      lastSeen: "Just now",
    });

    resetForm();
    setOpen(false);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button
          variant="ghost"
          className="gap-2 bg-transparent border border-gray-500 text-[#033043] dark:text-white"
        >
          <Plus className="w-8 h-8" />
          Add Devices
        </Button>
      </DialogTrigger>

      <DialogContent className="w-full sm:max-w-[425px] text-[#033043] dark:text-white">
        <DialogHeader>
          <DialogTitle className="text-xl font-medium mb-1">Add New Device</DialogTitle>
          <DialogDescription className="text-sm mb-2 text-[#033043B2] dark:text-[#E8E2D9]">
            Register a new device to manage your eSIM plans
          </DialogDescription>
        </DialogHeader>

        <Formik initialValues={initialValues} validationSchema={validationSchema} onSubmit={handleSubmit}>
          {({ values, errors, touched, setFieldValue, isSubmitting }) => {
            // ✅ Filter catalog list by selected Device Type (so no mismatch)
            const filteredCatalog = useMemo(() => {
              const ct = formTypeToCatalogType(values.type);
              if (!values.type) return DEVICES; // no type yet → show all
              if (!ct) return []; // Laptop/Desktop → show none from catalog (manual typing only)
              return DEVICES.filter((d) => d.type === ct);
            }, [values.type]);

            return (
              <Form className="space-y-4">
                {/* Device Name (same UI) + datalist dropdown */}
                <div className="flex flex-col gap-2">
                  <label htmlFor="name">Device Name</label>

                  <Field name="name">
                    {({ field }: any) => (
                      <>
                        <input
                          {...field}
                          id="name"
                          list="device-models"
                          placeholder="e.g., iPhone 14"
                          autoComplete="off"
                          className="w-full px-4 py-2 border rounded-md bg-transparent text-[#033043] dark:text-white dark:border-gray-700 focus:outline-none"
                          onChange={(e) => {
                            const next = e.target.value;
                            setFieldValue("name", next);

                            // ✅ If user typed/picked an exact device from list, auto-set type/model
                            const match = findCatalogDeviceByLabel(next);
                            if (match) {
                              setFieldValue("type", catalogTypeToFormType(match.type));
                              setFieldValue("model", match.model);
                              // optional: setFieldValue("os", match.note ?? "");
                            }
                          }}
                          onBlur={(e) => {
                            field.onBlur(e);

                            // ✅ Enforce mismatch rule:
                            // If typed device exists but doesn't match selected type → clear name
                            const match = findCatalogDeviceByLabel(values.name);
                            if (match && values.type) {
                              const correctType = catalogTypeToFormType(match.type);
                              if (values.type !== correctType) {
                                setFieldValue("name", "");
                                setFieldValue("model", "");
                              }
                            }
                          }}
                        />

                        {/* ✅ This does NOT change your UI; it only powers dropdown */}
                        <datalist id="device-models">
                          {filteredCatalog.slice(0, 400).map((d: any) => (
                            <option key={d.id} value={deviceLabel(d)} />
                          ))}
                        </datalist>
                      </>
                    )}
                  </Field>

                  <ErrorMessage name="name" component="div" className="text-xs text-red-500 mt-1" />
                </div>

                {/* Device Type (same UI) */}
                <div className="flex flex-col gap-2">
                  <label htmlFor="type">Device Type</label>

                  <Select
                    name="type"
                    value={values.type}
                    onValueChange={(value) => {
                      setFieldValue("type", value);

                      // ✅ If current typed name belongs to a different type, clear it
                      const match = findCatalogDeviceByLabel(values.name);
                      if (match) {
                        const correctType = catalogTypeToFormType(match.type);
                        if (value !== correctType) {
                          setFieldValue("name", "");
                          setFieldValue("model", "");
                        }
                      }
                    }}
                  >
                    <SelectTrigger
                      id="type"
                      className={errors.type && touched.type ? "border-red-500" : "w-full bg-transparent"}
                    >
                      <SelectValue placeholder="Select device type" />
                    </SelectTrigger>

                    <SelectContent className="bg-white dark:bg-[#141B24] dark:border-gray-700">
                      <SelectItem value="Mobile">Mobile</SelectItem>
                      <SelectItem value="Laptop">Laptop</SelectItem>
                      <SelectItem value="Tablet">Tablet</SelectItem>
                      <SelectItem value="Desktop">Desktop</SelectItem>
                      <SelectItem value="Watch">Watch</SelectItem>
                    </SelectContent>
                  </Select>

                  <ErrorMessage name="type" component="div" className="text-xs text-red-500 mt-1" />
                </div>

                {/* Model (Optional) */}
                <div className="flex flex-col gap-2">
                  <label htmlFor="model">Model (Optional)</label>
                  <Field
                    id="model"
                    name="model"
                    placeholder="e.g., iPhone 14 Pro"
                    className="w-full px-4 py-2 border rounded-md bg-transparent text-[#033043] dark:text-white dark:border-gray-700 focus:outline-none"
                  />
                </div>

                {/* OS (Optional) */}
                <div className="flex flex-col gap-2">
                  <label htmlFor="os">Operating System (Optional)</label>
                  <Field
                    id="os"
                    name="os"
                    placeholder="e.g., iOS 17.0"
                    className="w-full px-4 py-2 border rounded-md bg-transparent text-[#033043] dark:text-white dark:border-gray-700 focus:outline-none"
                  />
                </div>

                <div className="flex justify-end gap-3">
                  <Button type="button" variant="outline" onClick={() => setOpen(false)}>
                    Cancel
                  </Button>

                  <Button
                    type="submit"
                    disabled={isSubmitting}
                    className="bg-[#E27E36] text-white text-sm tracking-wider py-3 px-7 rounded-sm transition-all duration-300 transform hover:scale-105 hover:bg-[#c45e15]"
                  >
                    Add Device
                  </Button>
                </div>
              </Form>
            );
          }}
        </Formik>
      </DialogContent>
    </Dialog>
  );
};

export default AddDeviceDialog;
