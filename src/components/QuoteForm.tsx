"use client";

import { useState, type FormEvent } from "react";
import { type Lang } from "@/lib/content";

type RequestPreview = {
  name: string;
  company: string;
  email: string;
  phone: string;
  equipment: string;
  quantity: string;
  deliveryDate: string;
  message: string;
  attachment: string;
};

export function QuoteForm({ lang }: { lang: Lang }) {
  const ru = lang === "ru";
  const [preview, setPreview] = useState<RequestPreview | null>(null);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const file = formData.get("attachment");
    setPreview({
      name: String(formData.get("name") ?? ""),
      company: String(formData.get("company") ?? ""),
      email: String(formData.get("email") ?? ""),
      phone: String(formData.get("phone") ?? ""),
      equipment: String(formData.get("equipment") ?? ""),
      quantity: String(formData.get("quantity") ?? ""),
      deliveryDate: String(formData.get("deliveryDate") ?? ""),
      message: String(formData.get("message") ?? ""),
      attachment: file instanceof File && file.size > 0 ? file.name : "",
    });
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <div className="form-intro">
        {ru
          ? "Заполните известные данные. Сейчас форма работает в режиме предварительного просмотра: информация не отправляется и не сохраняется."
          : "Complete the details you have available. The form is currently a preview only: information is not sent or stored."}
      </div>

      <div className="form-grid">
        <div className="field">
          <label htmlFor="request-name">{ru ? "Имя" : "Name"} *</label>
          <input required id="request-name" name="name" autoComplete="name" />
        </div>
        <div className="field">
          <label htmlFor="request-company">{ru ? "Компания" : "Company"}</label>
          <input id="request-company" name="company" autoComplete="organization" />
        </div>
        <div className="field">
          <label htmlFor="request-email">Email *</label>
          <input required id="request-email" type="email" name="email" autoComplete="email" />
        </div>
        <div className="field">
          <label htmlFor="request-phone">{ru ? "Телефон" : "Phone"}</label>
          <input id="request-phone" type="tel" name="phone" autoComplete="tel" />
        </div>
        <div className="field full">
          <label htmlFor="request-equipment">{ru ? "Оборудование / производитель / артикул" : "Equipment / manufacturer / part number"} *</label>
          <input
            required
            id="request-equipment"
            name="equipment"
            placeholder={ru ? "Модель оборудования, OEM-артикул или производитель" : "Equipment model, OEM part number or manufacturer"}
          />
        </div>
        <div className="field">
          <label htmlFor="request-quantity">{ru ? "Количество" : "Quantity"}</label>
          <input id="request-quantity" name="quantity" inputMode="numeric" />
        </div>
        <div className="field">
          <label htmlFor="request-date">{ru ? "Желаемая дата поставки" : "Target delivery date"}</label>
          <input id="request-date" type="date" name="deliveryDate" />
        </div>
        <div className="field full">
          <label htmlFor="request-message">{ru ? "Технические требования и комментарии" : "Technical requirements and comments"}</label>
          <textarea
            id="request-message"
            name="message"
            placeholder={ru ? "Укажите характеристики, условия эксплуатации и другие важные сведения" : "Add specifications, operating conditions and any other relevant details"}
          />
        </div>
        <div className="field full">
          <label htmlFor="request-attachment">{ru ? "Технические файлы (необязательно)" : "Technical files (optional)"}</label>
          <input
            id="request-attachment"
            name="attachment"
            type="file"
            accept=".pdf,.png,.jpg,.jpeg,.doc,.docx,.xls,.xlsx,.dwg,.dxf"
          />
          <small className="field-help">
            {ru
              ? "Можно выбрать спецификацию, чертёж или фото. Файл останется только в браузере и не будет загружен."
              : "You may select a specification, drawing or photo. The file stays in your browser and will not be uploaded."}
          </small>
        </div>
      </div>

      <button className="button button-blue submit-button" type="submit">
        {ru ? "Просмотреть запрос" : "Review request"}
      </button>

      {preview && (
        <div className="form-note" role="status" aria-live="polite">
          <strong>{ru ? "Предварительный просмотр сформирован" : "Request preview prepared"}</strong>
          <p>
            {ru
              ? "Это только локальный просмотр. Данные и выбранный файл никуда не отправлены и не сохранены."
              : "This is a local preview only. Your details and selected file have not been sent or saved."}
          </p>
          <dl className="request-preview">
            {[
              [ru ? "Имя" : "Name", preview.name],
              [ru ? "Компания" : "Company", preview.company],
              ["Email", preview.email],
              [ru ? "Телефон" : "Phone", preview.phone],
              [ru ? "Оборудование / артикул" : "Equipment / part number", preview.equipment],
              [ru ? "Количество" : "Quantity", preview.quantity],
              [ru ? "Дата поставки" : "Delivery date", preview.deliveryDate],
              [ru ? "Комментарий" : "Comments", preview.message],
              [ru ? "Файл" : "File", preview.attachment],
            ].filter(([, value]) => value).map(([label, value]) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
          <button className="preview-reset" type="button" onClick={() => setPreview(null)}>
            {ru ? "Изменить данные" : "Edit details"}
          </button>
        </div>
      )}
    </form>
  );
}
