export type ConditionType = 'title_contains' | 'category_equals' | 'priority_equals' | 'calendar_event_added' | 'email_received' | 'task_created';
export type ActionType = 'set_category' | 'add_tag' | 'set_priority' | 'create_followup' | 'send_notification';

export interface AutomationCondition {
  type: ConditionType;
  value: string;
}

export interface AutomationAction {
  type: ActionType;
  value: string;
}

export interface AutomationRule {
  id: string;
  name: string;
  isActive: boolean;
  condition: AutomationCondition;
  action: AutomationAction;
  createdAt: string;
}


















