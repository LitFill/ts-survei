'use server';

import { db } from '@/db';
import { submissions } from '@/db/schema/surveys';
import { createClient } from '@/lib/supabase/server';
import { revalidatePath } from 'next/cache';

export async function saveSurveyStep({
  surveyId,
  answers,
}: {
  surveyId: string;
  answers: Record<string, any>;
}) {
  try {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) {
      return { success: false, error: 'Unauthorized' };
    }

    const result = await db
      .insert(submissions)
      .values({
        surveyId,
        userId: user.id,
        answers,
      })
      .onConflictDoUpdate({
        target: [submissions.surveyId, submissions.userId],
        set: { answers },
      })
      .returning();

    revalidatePath('/surveys');
    return { success: true, data: result[0] };
  } catch (error: any) {
    console.error('Error saving survey step:', error);
    return { success: false, error: error.message };
  }
}
