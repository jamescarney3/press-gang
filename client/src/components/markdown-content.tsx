import MuiMarkdown from 'mui-markdown';

import styles from '~/styles/components/markdown-content.module.css';

interface MarkdownContentProps {
  content: string;
}

const MarkdownContent = (props: MarkdownContentProps) => {
  const { content } = props;

  return (
    <div className={styles.markdownContent}>
      <MuiMarkdown options={{ disableParsingRawHTML: true }}>{content}</MuiMarkdown>
    </div>
  );
};

export default MarkdownContent;
