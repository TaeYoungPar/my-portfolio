"use client";
import { motion } from "framer-motion";
import { fadeIn } from "@/variants";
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

const Contact = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormData>();

  const [modalIsOpen, setModalIsOpen] = useState<boolean>(false);
  const closeModal = () => setModalIsOpen(false);

  const customStyles = {
    overlay: {
      backgroundColor: "rgba(0, 0, 0, 0.6)",
      zIndex: 60,
      display: "grid",
      placeItems: "center",
      padding: "1rem",
    },
  };

  const sendEmail = (form: HTMLFormElement) => {
    emailjs
      .sendForm(
        process.env.NEXT_PUBLIC_SERVICE_ID as string,
        process.env.NEXT_PUBLIC_TEMPLATE_ID as string,
        form,
        process.env.NEXT_PUBLIC_PUBLIC_KEY as string
      )
      .then(
        () => {
          setModalIsOpen(true);
          form.reset();
        },
        (error) => {
          console.log(error.text);
          alert("이메일이 전송이 실패되었습니다.");
        }
      );
  };

  return (
    <main className="h-dvh overflow-y-auto scroll-pb-[var(--mobile-nav-height)] xl:scroll-pb-0">
      <div className="container mx-auto flex min-h-full items-center justify-center pt-28 pb-[var(--mobile-page-bottom)] text-center xl:pt-32 xl:pb-12 xl:text-left">
        <motion.div
          variants={fadeIn("down", 0.3)}
          initial="hidden"
          animate="show"
          exit="hidden"
          className="flex flex-col w-full max-w-[700px]"
        >
          <h1 className="h2 mb-8 text-center">Contact</h1>
          <form
            onSubmit={(event) => {
              const form = event.currentTarget;
              void handleSubmit(() => sendEmail(form))(event);
            }}
            className="flex-1 flex flex-col items-center xl:items-start gap-6 w-full mx-auto"
          >
            <div className="grid w-full gap-6 sm:grid-cols-2">
              <div className="w-full text-start">
                <input
                  type="text"
                  aria-label="이름"
                  autoComplete="name"
                  placeholder="이름"
                  className={`input ${errors.user_name && "mb-2"}`}
                  {...register("user_name", { required: true })}
                />
                {errors.user_name && <span>이름을 입력하세요.</span>}
              </div>
              <div className="w-full  text-start">
                <input
                  type="text"
                  aria-label="이메일"
                  inputMode="email"
                  autoComplete="email"
                  placeholder="이메일"
                  className={`input ${errors.user_email && "mb-2"}`}
                  {...register("user_email", { required: true })}
                />
                {errors.user_email && <span>이메일을 입력하세요.</span>}
              </div>
            </div>
            <input
              type="text"
              aria-label="제목"
              placeholder="제목"
              className="input"
              {...register("title")}
            />
            <textarea
              aria-label="내용"
              placeholder="내용"
              className="textarea"
              {...register("message")}
            />
            <button
              type="submit"
              className="btn rounded-full border border-white/50 w-[170px] px-8 transition-all duration-300 flex items-center justify-center overflow-hidden hover:border-accent group"
            >
              <span className="group-hover:-translate-y-[120%] group-hover:opacity-0 transition-all duration-500">
                Send
              </span>
              <BsArrowRight className="-translate-y-[120%] opacity-0 group-hover:flex  group-hover:-translate-y-0  group-hover:opacity-100 transition-all duration-300 absolute text-[22px]" />
            </button>
          </form>
        </motion.div>
        {modalIsOpen ? (
          <Modal
            isOpen={true}
            ariaHideApp={false}
            style={customStyles}
            onRequestClose={closeModal}
            contentLabel="이메일 전송 완료"
            className="max-h-full w-full max-w-md overflow-y-auto rounded-[10px] bg-white p-6 text-center text-black"
          >
            <h2 className="text-3xl font-semibold sm:text-4xl">감사합니다!</h2>
            <div className="my-4">
              최대한 빠르게 연락드리겠습니다.
            </div>
            <button
              onClick={closeModal}
              className="border font-semibold  p-4 w-40 rounded-full hover:bg-black hover:text-white duration-300"
            >
              확인
            </button>
          </Modal>
        ) : null}
      </div>
    </main>
  );
};

export default Contact;
