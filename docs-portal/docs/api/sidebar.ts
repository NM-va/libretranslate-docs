import type { SidebarsConfig } from "@docusaurus/plugin-content-docs";

const sidebar: SidebarsConfig = {
  apisidebar: [
    {
      type: "doc",
      id: "api/libretranslate-api",
    },
    {
      type: "category",
      label: "Перевод",
      items: [
        {
          type: "doc",
          id: "api/translate-text",
          label: "Перевести текст",
          className: "api-method post",
        },
        {
          type: "doc",
          id: "api/translate-file",
          label: "Перевести файл",
          className: "api-method post",
        },
      ],
    },
    {
      type: "category",
      label: "Языки",
      items: [
        {
          type: "doc",
          id: "api/get-languages",
          label: "Получить список поддерживаемых языков",
          className: "api-method get",
        },
        {
          type: "doc",
          id: "api/detect-language",
          label: "Определить язык текста",
          className: "api-method post",
        },
      ],
    },
    {
      type: "category",
      label: "Система",
      items: [
        {
          type: "doc",
          id: "api/check-health",
          label: "Проверить работоспособность сервиса",
          className: "api-method get",
        },
      ],
    },
  ],
};

export default sidebar.apisidebar;
