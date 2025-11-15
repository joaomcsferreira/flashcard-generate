"use client";

import { CircleAlert, CircleCheck, Info, TriangleAlert } from "lucide-react";
import { toast as sonnerToast } from "sonner";

type ToastType = "success" | "error" | "warning" | "info";

interface ToastProps {
  id?: string | number;
  title: string;
  description?: string;
  type?: ToastType;
}

export const toast = {
  success: ({ title, description }: ToastProps) => {
    sonnerToast.custom((id) => (
      <Toast id={id} title={title} description={description} type="success" />
    ));
  },

  error: ({ title, description }: ToastProps) => {
    sonnerToast.custom((id) => (
      <Toast id={id} title={title} description={description} type="error" />
    ));
  },

  warning: ({ title, description }: ToastProps) => {
    sonnerToast.custom((id) => (
      <Toast id={id} title={title} description={description} type="warning" />
    ));
  },

  info: ({ title, description }: ToastProps) => {
    sonnerToast.custom((id) => (
      <Toast id={id} title={title} description={description} type="info" />
    ));
  },
};

function Toast(props: ToastProps) {
  const { title, description, id, type = "info" } = props;

  const getColorClasses = () => {
    switch (type) {
      case "success":
        return "bg-green-500 text-white";
      case "error":
        return "bg-red-500 text-white";
      case "warning":
        return "bg-yellow-500 text-black";
      case "info":
      default:
        return "bg-blue-500 text-white";
    }
  };

  const getIcon = () => {
    switch (type) {
      case "success":
        return <CircleCheck className="w-5 h-5" />;
      case "error":
        return <CircleAlert className="w-5 h-5" />;
      case "warning":
        return <TriangleAlert className="w-5 h-5" />;
      case "info":
      default:
        return <Info className="w-5 h-5" />;
    }
  };

  return (
    <div
      className={`flex rounded-lg shadow-lg ring-1 ring-black/5 w-full md:min-w-[400px] md:max-w-[500px] items-center p-4 ${getColorClasses()}`}
    >
      <div className="flex flex-1 items-center gap-3">
        <div className="flex-shrink-0">{getIcon()}</div>

        <div className="w-full">
          <p className="text-sm font-medium">{title}</p>
          {description && <p className="mt-1 text-sm opacity-80">{description}</p>}
        </div>
      </div>
    </div>
  );
}
