import { Button } from '@mui/material';

import MarkdownContent from '~/components/markdown-content';
import type { Question, JobApplication } from '~/types';

import styles from '~/styles/components/application-question.module.css';
import { useDeleteJobApplicationComment } from '~/services/queries';

interface ApplicationQuestionProps {
  question: Question;
  application: JobApplication;
}

const ApplicationComment = (props: ApplicationQuestionProps) => {
  const { application, question } = props;

  const deleteApplicationCommentMutation = useDeleteJobApplicationComment(application.id, question.id);

  const onClickDeleteButton = () => {
    deleteApplicationCommentMutation.mutate();
  };

  return (
    <div className={styles.question}>
      <span className={styles.questionDate}>{question.createdAtYmd}</span>
      <Button className={styles.questionButton} onClick={onClickDeleteButton}>
        ✕
      </Button>
      <h3 className={styles.questionHeading}>Prompt:</h3>
      <div className={styles.questionPrompt}>
        <MarkdownContent content={question.prompt} />
      </div>
      <h3 className={styles.questionHeading}>Answer:</h3>
      <div className={styles.questionAnswer}>
        <MarkdownContent content={question.answer} />
      </div>
    </div>
  );
};

export default ApplicationComment;
