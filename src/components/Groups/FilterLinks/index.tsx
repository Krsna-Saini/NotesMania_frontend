import React from 'react'
const escapeContent = (text: string) => {
  return text
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll("{", "&#123;")
    .replaceAll("}", "&#125;");
};

const FilterLinks = ({ content }: { content: string }) => {
  const urlRegex = /https?:\/\/[^\s]+/g;
  const escapedContent = escapeContent(content);

  return (
    <div className="flex w-64 break-words lg:w-full lg:max-w-fit md:w-84 flex-wrap">
      {escapedContent.split(" ").map((item, index) => {
        if (urlRegex.test(item)) {
          return (
            <a
              target="_blank"
              rel="noopener noreferrer"
              key={index}
              href={item}
              className="text-blue-500 inline-block w-fit max-w-full break-words"
              dangerouslySetInnerHTML={{ __html: item }}
            />
          );
        } else {
          return (
            <span
              className="w-fit max-w-full break-words"
              key={index}
              dangerouslySetInnerHTML={{ __html: item + "&nbsp;" }}
            />
          );
        }
      })}
    </div>
  );
};

export default FilterLinks