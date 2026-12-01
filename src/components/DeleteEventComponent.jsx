import PropTypes from "prop-types";
import { useState } from "react";
import { FaTrash } from "react-icons/fa";
import { useDeleteEvent } from "../hooks/event-hook";
import Spinner from "./Spinner";

const DeleteEventComponent = ({ slug }) => {
  const [show, setShow] = useState(false);
  const { deleteEventMutation, isDeletingEvent } = useDeleteEvent();

  const onDelete = (id) => {
    deleteEventMutation(id, {
      onSuccess: () => {
        setShow(false);
      },
    });
  };

  return (
    <div>
      <button
        disabled={isDeletingEvent}
        onClick={() => setShow(true)}
        className="inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-sm font-semibold text-red-600 transition hover:bg-red-50 disabled:opacity-60"
      >
        <FaTrash className="text-xs" /> Delete
      </button>

      {show && (
        <div
          role="alertdialog"
          aria-label="Confirm delete"
          className="absolute inset-0 z-10 flex items-center justify-center bg-ink/60 p-6 backdrop-blur-sm"
        >
          <div className="w-full max-w-xs rounded-2xl bg-white p-5 text-center shadow-lift">
            <p className="font-medium text-ink">
              Are you sure you want to delete?
            </p>

            <div className="mt-4 flex items-center justify-center gap-3">
              <button
                disabled={isDeletingEvent}
                onClick={() => setShow(false)}
                className="btn-outline px-4 py-2 text-sm"
              >
                Cancel
              </button>

              <button
                disabled={isDeletingEvent}
                onClick={() => onDelete(slug)}
                className="btn px-4 py-2 text-sm bg-red-600 text-white hover:bg-red-700"
              >
                <FaTrash className="text-xs" /> Yes
                {isDeletingEvent && <Spinner size="sm" color="text-white" />}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

DeleteEventComponent.propTypes = {
  slug: PropTypes.string,
};

export default DeleteEventComponent;
