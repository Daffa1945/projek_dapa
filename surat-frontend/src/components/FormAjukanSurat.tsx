import React, { useEffect, useState } from "react";
import { createRequest, fetchTypes } from "../services/surat";

type TType = { id:number; code:string; name:string; fields?: Array<any> };

export default function FormAjukanSurat({ onSuccess }: { onSuccess: () => void }) {
  const [types, setTypes] = useState<TType[]>([]);
  const [typeId, setTypeId] = useState<number | null>(null);
  const [form, setForm] = useState<Record<string, any>>({});
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState<string | null>(null);

  useEffect(() => { (async () => setTypes(await fetchTypes()))(); }, []);

  const activeType = types.find(t => t.id === typeId);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!typeId) return setErr("Pilih jenis surat dulu.");
    setErr(null);
    setLoading(true);
    try {
      await createRequest({ surat_type_id: typeId, data: form });
      onSuccess();
    } catch (e:any) {
      setErr(e?.response?.data?.message || "Gagal mengajukan surat.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={submit}>
      {err && <div className="alert alert-danger">{err}</div>}

      <div className="mb-3">
        <label className="form-label">Jenis Surat</label>
        <select className="form-select" value={typeId ?? ''} onChange={e => setTypeId(Number(e.target.value)||null)} required>
          <option value="">-- Pilih --</option>
          {types.map(t => <option key={t.id} value={t.id}>{t.name}</option>)}
        </select>
      </div>

      {activeType?.fields?.length ? (
        <div className="mb-3">
          <div className="row g-3">
            {activeType.fields.map((f:any) => (
              <div className="col-12" key={f.name}>
                <label className="form-label">{f.label}</label>
                {f.type === 'textarea' ? (
                  <textarea className="form-control"
                    required={!!f.required}
                    value={form[f.name] || ''}
                    onChange={e => setForm({...form, [f.name]: e.target.value})}
                  />
                ) : (
                  <input className="form-control"
                    type={f.type || 'text'}
                    required={!!f.required}
                    value={form[f.name] || ''}
                    onChange={e => setForm({...form, [f.name]: e.target.value})}
                  />
                )}
              </div>
            ))}
          </div>
        </div>
      ) : null}

      <div className="d-grid">
        <button className="btn btn-primary" disabled={loading}>
          {loading ? "Mengajukan..." : "Ajukan Surat"}
        </button>
      </div>
    </form>
  );
}
