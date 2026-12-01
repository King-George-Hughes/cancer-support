import { PropTypes } from "prop-types";
import { Link, useNavigate } from "react-router-dom";
import { useForm, Controller } from "react-hook-form";
import { useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import SimpleMDE from "react-simplemde-editor";
import { useCreateEvent, useUpdateEvent } from "../hooks/event-hook";
import ErrorMessage from "./ErrorMessage";
import Spinner from "./Spinner";
import z from "zod";
import "easymde/dist/easymde.min.css";

const EventForm = ({ event = {} }) => {
  const eventSchema = z.object({
    title: z
      .string({
        required_error: "Title is required",
      })
      .min(2, { message: "Title field should be at least 2 characters!" })
      .max(255),
    description: z
      .string({
        required_error: "Description is required",
      })
      .min(2, {
        message: "Description field should be at least 2 characters!",
      }),
    cover_image: z.any().nullable(),
    images: z.any().nullable(),
  });

  const isEditSession = Boolean(event.id);
  const [images, setImages] = useState();
  const [coverImage, setCoverImage] = useState();

  const { createEventMutation, isCreatingEvent } = useCreateEvent();
  const { updateEventMutation, isUpdatingEvent } = useUpdateEvent();

  const navigate = useNavigate();

  const {
    register,
    control,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(eventSchema),
  });

  // Cover Image
  // Handle cover image
  const handleCoverImageChange = (event) => {
    setCoverImage(event.target.files[0]);
  };

  //   Image
  const handleImagesChange = (event) => {
    const imagesArray = [];

    for (let i = 0; i < event.target.files.length; i++) {
      imagesArray.push(event.target.files[i]);
    }

    setImages(imagesArray);
  };

  const onSubmit = (data) => {
    const formData = new FormData();

    if (!data.title || !data.description) return;

    if (isEditSession) {
      formData.append("_method", "PUT");

      coverImage && formData.append("cover_image", coverImage);

      images &&
        images?.forEach((file) => {
          formData.append("images[]", file);
        });
    } else {
      formData.append("cover_image", coverImage);

      images?.forEach((file) => {
        formData.append("images[]", file);
      });
    }

    formData.append("title", data.title);
    formData.append("description", data.description);

    if (isEditSession)
      updateEventMutation(
        { eventData: formData, slug: event.slug },
        {
          onSuccess: () => {
            navigate("/event");
          },
        }
      );
    else
      createEventMutation(formData, {
        onSuccess: () => {
          navigate("/event");
        },
      });
  };

  return (
    <div className="card overflow-hidden">
      <div className="border-b border-ink/5 bg-gradient-to-br from-brand-50 to-white px-6 py-8 md:px-10">
        <span className="eyebrow">Admin · Events</span>
        <h1 className="heading-md mt-3">
          {isEditSession ? "Update Event" : "Add an Event"}
        </h1>
        <p className="mt-2 text-ink-soft">
          {isEditSession
            ? "Edit the details below. Leave the media fields empty to keep the current files."
            : "Fill in the details below to publish a new event."}
        </p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-10 px-6 py-8 md:px-10">
        {/* Details */}
        <fieldset className="space-y-5">
          <legend className="text-sm font-semibold uppercase tracking-[0.15em] text-ink-muted">
            Details
          </legend>

          <div>
            <label htmlFor="Title" className="field-label">
              Title
            </label>
            <input
              type="text"
              {...register("title")}
              defaultValue={event?.title}
              id="Title"
              autoComplete="off"
              className="field-input"
              placeholder="Event title"
            />
            <ErrorMessage>{errors.title?.message}</ErrorMessage>
          </div>
        </fieldset>

        {/* Media */}
        <fieldset className="space-y-5">
          <legend className="text-sm font-semibold uppercase tracking-[0.15em] text-ink-muted">
            Media
          </legend>

          <div>
            <label htmlFor="CoverImage" className="field-label">
              Cover image / video{" "}
              <span className="font-normal text-ink-muted">
                (50mb or less for videos)
              </span>
            </label>
            <input
              type="file"
              id="CoverImage"
              name="cover_image"
              accept="image/*,video/*"
              onChange={handleCoverImageChange}
              className="block w-full cursor-pointer rounded-xl border border-dashed border-ink/20 bg-sand-50 px-4 py-3 text-sm text-ink-soft transition file:mr-4 file:cursor-pointer file:rounded-full file:border-0 file:bg-brand-50 file:px-4 file:py-2 file:text-sm file:font-semibold file:text-brand-700 hover:border-brand-300 hover:file:bg-brand-100 focus:outline-none focus:ring-4 focus:ring-brand-100"
            />
            <ErrorMessage>{errors.cover_image?.message}</ErrorMessage>
          </div>

          <div>
            <label htmlFor="Images" className="field-label">
              Gallery images{" "}
              <span className="font-normal text-ink-muted">(optional)</span>
            </label>
            <input
              type="file"
              id="Images"
              name="images"
              accept="image/*"
              onChange={handleImagesChange}
              multiple
              className="block w-full cursor-pointer rounded-xl border border-dashed border-ink/20 bg-sand-50 px-4 py-3 text-sm text-ink-soft transition file:mr-4 file:cursor-pointer file:rounded-full file:border-0 file:bg-brand-50 file:px-4 file:py-2 file:text-sm file:font-semibold file:text-brand-700 hover:border-brand-300 hover:file:bg-brand-100 focus:outline-none focus:ring-4 focus:ring-brand-100"
            />
            <ErrorMessage>{errors.images?.message}</ErrorMessage>
          </div>
        </fieldset>

        {/* Description */}
        <fieldset className="space-y-3">
          <legend className="text-sm font-semibold uppercase tracking-[0.15em] text-ink-muted">
            Description
          </legend>
          <label htmlFor="Description" className="field-label">
            Event write-up{" "}
            <span className="font-normal text-ink-muted">(Markdown supported)</span>
          </label>
          <div className="overflow-hidden rounded-xl [&_.CodeMirror]:border-0 [&_.CodeMirror]:text-base [&_.editor-statusbar]:border-t [&_.editor-statusbar]:border-ink/5 [&_.editor-toolbar]:rounded-none [&_.editor-toolbar]:border-0 [&_.editor-toolbar]:border-b [&_.editor-toolbar]:border-ink/10 [&_.editor-toolbar]:bg-sand-50 border border-ink/20 bg-white focus-within:border-brand-500 focus-within:ring-4 focus-within:ring-brand-100">
            <Controller
              name="description"
              id="Description"
              control={control}
              defaultValue={event?.description}
              render={({ field }) => (
                <SimpleMDE
                  placeholder="Enter description here..."
                  {...field}
                />
              )}
            />
          </div>
          <ErrorMessage>{errors.description?.message}</ErrorMessage>
        </fieldset>

        <div className="flex flex-col-reverse gap-3 border-t border-ink/5 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <Link to="/event" className="btn-outline">
            Back
          </Link>
          <button
            type="submit"
            disabled={isCreatingEvent || isUpdatingEvent}
            className="btn-primary"
          >
            {isEditSession ? "Update Event" : "Add Event"}
            {(isCreatingEvent || isUpdatingEvent) && (
              <Spinner size="sm" color="text-white" />
            )}
          </button>
        </div>
      </form>
    </div>
  );
};

EventForm.propTypes = {
  event: PropTypes.object,
  client: PropTypes.object,
};

export default EventForm;
