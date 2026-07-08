"use client";
import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/ui/Card";
import { Button } from "@/ui/Button";
import { Input } from "@/ui/Input";
import { toast } from "sonner";
import { getAutomationRules, saveAutomationRules, getAutomationTemplates, getAutomationLogs } from "@/lib/automationService";
import { AutomationRule, ConditionType, ActionType } from "@/types/automation";
import { Trash2, Plus, Power, PowerOff, BookTemplate, ShoppingBag, History } from 'lucide-react';

export default function AutomationsPage() {
  const [rules, setRules] = useState<AutomationRule[]>([]);
  const [logs, setLogs] = useState<any[]>([]);
  const [newRuleName, setNewRuleName] = useState("");
  const [conditionType, setConditionType] = useState<ConditionType>("title_contains");
  const [conditionValue, setConditionValue] = useState("");
  const [actionType, setActionType] = useState<ActionType>("set_category");
  const [actionValue, setActionValue] = useState("");
  const [view, setView] = useState<'rules' | 'logs'>('rules');

  useEffect(() => {
    getAutomationRules().then(setRules);
    getAutomationLogs().then(setLogs);
  }, []);

  const handleSave = async (updatedRules: AutomationRule[]) => {
    setRules(updatedRules);
    await saveAutomationRules(updatedRules);
  };

  const loadTemplates = async () => {
    const templates = getAutomationTemplates();
    const updated = [...rules, ...templates];
    await handleSave(updated);
    toast.success("Şablonlar eklendi.");
  };

  const openMarketplace = () => {
    toast.info("Otomasyon Marketplace yakında açılacak!");
  };

  const addRule = async () => {
    if (!newRuleName || !conditionValue || !actionValue) {
        toast.error("Lütfen tüm alanları doldurun.");
        return;
    }
    const newRule: AutomationRule = {
        id: crypto.randomUUID(),
        name: newRuleName,
        isActive: true,
        condition: { type: conditionType, value: conditionValue },
        action: { type: actionType, value: actionValue },
        createdAt: new Date().toISOString()
    };
    const updated = [...rules, newRule];
    await handleSave(updated);
    toast.success("Kural eklendi.");
    setNewRuleName("");
    setConditionValue("");
    setActionValue("");
  };

  const deleteRule = async (id: string) => {
    await handleSave(rules.filter(r => r.id !== id));
    toast.success("Kural silindi.");
  };

  const toggleRule = async (id: string) => {
    await handleSave(rules.map(r => r.id === id ? { ...r, isActive: !r.isActive } : r));
  };

  return (
    <div className="p-8">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Otomasyon Kuralları</h1>
        <div className="flex gap-2">
            <Button variant={view === 'rules' ? 'default' : 'outline'} onClick={() => setView('rules')}>Kurallar</Button>
            <Button variant={view === 'logs' ? 'default' : 'outline'} onClick={() => setView('logs')}><History size={16} className="mr-2"/> Geçmiş Loglar</Button>
            <Button variant="outline" onClick={loadTemplates}><BookTemplate size={16} className="mr-2"/> Şablon Ekle</Button>
            <Button variant="outline" onClick={openMarketplace}><ShoppingBag size={16} className="mr-2"/> Marketplace</Button>
        </div>
      </div>
      
      {view === 'rules' && (
      <>
      <Card className="mb-6">
        <CardHeader><CardTitle>Yeni Kural Ekle</CardTitle></CardHeader>
        <CardContent className="space-y-4">
            <Input placeholder="Kural Adı (Örn: Fatura Gelenleri)" value={newRuleName} onChange={e => setNewRuleName(e.target.value)} />
            
            <div className="flex gap-2 items-center bg-muted/50 p-4 rounded border">
                <span className="font-bold w-12">EĞER</span>
                <select className="border rounded p-2" value={conditionType} onChange={e => setConditionType(e.target.value as ConditionType)}>
                    <option value="title_contains">Başlık İçeriyorsa</option>
                    <option value="category_equals">Kategori Eşitse</option>
                    <option value="priority_equals">Öncelik Eşitse</option>
                    <option value="calendar_event_added">Takvime Etkinlik Eklendiyse</option>
                    <option value="email_received">E-posta Alındıysa</option>
                    <option value="task_created">Görev Oluşturulduysa</option>
                </select>
                <Input placeholder="Değer..." value={conditionValue} onChange={e => setConditionValue(e.target.value)} />
            </div>

            <div className="flex gap-2 items-center bg-muted/50 p-4 rounded border">
                <span className="font-bold w-12">İSE</span>
                <select className="border rounded p-2" value={actionType} onChange={e => setActionType(e.target.value as ActionType)}>
                    <option value="set_category">Kategoriyi Değiştir</option>
                    <option value="add_tag">Etiket Ekle</option>
                    <option value="set_priority">Önceliği Değiştir</option>
                    <option value="create_followup">Takip Oluştur</option>
                    <option value="send_notification">Otomatik Bildirim Gönder</option>
                </select>
                <Input placeholder="Değer..." value={actionValue} onChange={e => setActionValue(e.target.value)} />
            </div>

            <Button onClick={addRule}><Plus size={16} className="mr-2" /> Kural Oluştur</Button>
        </CardContent>
      </Card>

      <div className="grid gap-4">
        <h2 className="text-xl font-bold">Mevcut Kurallar</h2>
        {rules.length === 0 && <p className="text-muted-foreground">Henüz otomasyon kuralı bulunmuyor.</p>}
        {rules.map(rule => (
            <Card key={rule.id} className={rule.isActive ? '' : 'opacity-60'}>
                <CardContent className="p-4 flex justify-between items-center">
                    <div>
                        <h3 className="font-bold">{rule.name}</h3>
                        <p className="text-sm text-muted-foreground">
                            Eğer <span className="font-semibold">{rule.condition.type}</span> = {rule.condition.value} <br/>
                            İse <span className="font-semibold">{rule.action.type}</span> = {rule.action.value}
                        </p>
                    </div>
                    <div className="flex gap-2">
                        <Button variant={rule.isActive ? 'default' : 'outline'} size="sm" onClick={() => toggleRule(rule.id)}>
                            {rule.isActive ? <Power size={16} /> : <PowerOff size={16} />}
                        </Button>
                        <Button variant="destructive" size="sm" onClick={() => deleteRule(rule.id)}><Trash2 size={16} /></Button>
                    </div>
                </CardContent>
            </Card>
        ))}
      </div>
      </>
      )}

      {view === 'logs' && (
        <div className="grid gap-2">
            <h2 className="text-xl font-bold mb-4">Otomasyon Geçmişi</h2>
            {logs.length === 0 && <p className="text-muted-foreground">Geçmiş kayıt bulunmuyor.</p>}
            {logs.slice().reverse().map(log => (
                <div key={log.id} className="p-3 border rounded flex flex-col gap-1 bg-muted/50">
                    <div className="flex justify-between">
                        <span className="font-bold">{log.ruleName}</span>
                        <span className="text-xs text-muted-foreground">{new Date(log.timestamp).toLocaleString()}</span>
                    </div>
                    <p className="text-sm">Görev: {log.taskTitle}</p>
                    {log.status === 'success' ? (
                        <p className="text-xs text-green-600 font-semibold">Başarılı</p>
                    ) : (
                        <p className="text-xs text-red-600 font-semibold">Hata: {log.details}</p>
                    )}
                </div>
            ))}
        </div>
      )}
    </div>
  );
}







