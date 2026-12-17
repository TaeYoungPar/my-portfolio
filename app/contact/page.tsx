"use client";

import { useState } from "react";
import { BsArrowRight } from "react-icons/bs";
import { useForm } from "react-hook-form";
import emailjs from "@emailjs/browser";
import Modal from "react-modal";

type FormData = {
  user_name: string;
  user_email: string;
  title: string;
  message: string;
};

const modalStyles = {
  overlay: {
    backgroundColor: "rgba(0, 0, 0, 0.6)",
    zIndex: 60,
    display: "grid",
    placeItems: "center",
    padding: "1rem",
  },
};

export default function Contact() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FormData>();
  const [modalIsOpen, setModalIsOpen] = useState(false);
  const [sendError, setSendError] = useState(false);
  const closeModal = () => setModalIsOpen(false);

  async function sendEmail(form: HTMLFormElement) {
    setSendError(false);
    try {
      await emailjs.sendForm(
        process.env.NEXT_PUBLIC_SERVICE_ID as string,
        process.env.NEXT_PUBLIC_TEMPLATE_ID as string,
        form,
        process.env.NEXT_PUBLIC_PUBLIC_KEY as string
      );
      reset();
      setModalIsOpen(true);
    } catch {
      setSendError(true);
    }
  }

  return (
    <main className="h-dvh overflow-y-auto scroll-pb-[var(--mobile-nav-height)] xl:scroll-pb-0">
      <div className="mx-auto max-w-[700px] px-6 pt-28 pb-[var(--mobile-page-bottom)] sm:px-8 xl:pt-32 xl:pb-12">
        <h1 className="h2 mb-8">연락하기</h1>
        <form
          noValidate
          aria-busy={isSubmitting}
          onSubmit={(event) => {
            if (isSubmitting) {
              event.preventDefault();
              return;
            }
            const form = event.currentTarget;
            void handleSubmit(() => sendEmail(form))(event);
          }}
          className="grid gap-5"
        >
          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="contact-name" className="mb-2 block text-sm font-semibold">이름</label>
              <input
                id="contact-name"
                type="text"
                autoComplete="name"
                required
                aria-invalid={!!errors.user_name}
                aria-describedby={errors.user_name ? "contact-name-error" : undefined}
                className="input pl-4"
                {...register("user_name", {
                  validate: (value) => Boolean(value.trim()) || "이름을 입력하세요.",
                })}
              />
              {errors.user_name && <p id="contact-name-error" className="mt-1 text-sm text-rose-100">{errors.user_name.message}</p>}
            </div>
            <div>
              <label htmlFor="contact-email" className="mb-2 block text-sm font-semibold">이메일</label>
              <input
                id="contact-email"
                type="email"
                autoComplete="email"
                required
                aria-invalid={!!errors.user_email}
                aria-describedby={errors.user_email ? "contact-email-error" : undefined}
                className="input pl-4"
                {...register("user_email", {
                  required: "이메일을 입력하세요.",
                  pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: "이메일 주소 형식을 확인하세요." },
                })}
              />
              {errors.user_email && <p id="contact-email-error" className="mt-1 text-sm text-rose-100">{errors.user_email.message}</p>}
            </div>
          </div>
          <div>
            <label htmlFor="contact-title" className="mb-2 block text-sm font-semibold">제목 <span className="font-normal text-white/75">(선택)</span></label>
            <input id="contact-title" type="text" className="input pl-4" {...register("title")} />
          </div>
          <div>
            <label htmlFor="contact-message" className="mb-2 block text-sm font-semibold">내용</label>
            <textarea
              id="contact-message"
              required
              aria-invalid={!!errors.message}
              aria-describedby={errors.message ? "contact-message-error" : undefined}
              className="textarea block h-36 p-4 sm:h-44"
              {...register("message", {
                validate: (value) => Boolean(value.trim()) || "내용을 입력하세요.",
              })}
            />
            {errors.message && <p id="contact-message-error" className="mt-1 text-sm text-rose-100">{errors.message.message}</p>}
          </div>
          {sendError && (
            <p role="alert" className="text-sm text-rose-100">
              메시지를 보내지 못했습니다. 입력하신 내용은 남아 있으니 잠시 후 다시 시도해 주세요.
            </p>
          )}
          <div>
            <span role="status" className="sr-only">{isSubmitting ? "메시지를 보내는 중입니다." : ""}</span>
            <button
              type="submit"
              disabled={isSubmitting}
              className="inline-flex min-h-12 items-center gap-2 rounded-xl bg-sky-100 px-5 font-semibold text-slate-950 transition-colors hover:bg-white disabled:cursor-wait disabled:bg-sky-100/70"
            >
              {isSubmitting ? "보내는 중…" : "메시지 보내기"}
              <BsArrowRight aria-hidden="true" />
            </button>
          </div>
        </form>
        <Modal
          isOpen={modalIsOpen}
          ariaHideApp={false}
          style={modalStyles}
          onRequestClose={closeModal}
          contentLabel="이메일 전송 완료"
          className="max-h-full w-full max-w-md overflow-y-auto rounded-[10px] bg-white p-6 text-center text-slate-950"
        >
          <h2 className="text-2xl font-semibold">감사합니다!</h2>
          <div className="my-4">최대한 빠르게 연락드리겠습니다.</div>
          <button
            onClick={closeModal}
            className="min-h-12 rounded-xl bg-slate-900 px-6 font-semibold text-white hover:bg-slate-700"
          >
            확인
          </button>
        </Modal>
      </div>
    </main>
  );
}
