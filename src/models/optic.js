import { createFormData } from '../formData.js';
const resource = '/optic';
const typeResource = '/optictype';

export default function createOptics(axios){
  return {
    async getAll(){
      const res = await axios.get(`${resource}`);
      return res.data;
    },
    async get(id){
      if(!id){
        throw new Error('Id argument reguired.');
      }
      const res = await axios.get(`${resource}/${id}`);
      return res.data;
    },
    async create(payload){
      const formData = await createFormData();
      Object.keys(payload).forEach((k)=>{ payload[k] === null ? formData.append(k,'null'):formData.append(k,payload[k]) });
      const res = await axios.post(`${resource}`,formData, {headers:{'Content-Type':'multipart/form-data'}});
      return res.data;
    },
    async update(id,payload){
      const formData = await createFormData();
      Object.keys(payload).forEach((k)=>{ payload[k] === null ? formData.append(k,'null'):formData.append(k,payload[k]) });
      const res = await axios.put(`${resource}/${id}`,formData, {headers:{'Content-Type':'multipart/form-data'}});
      return res.data;
    },
    async delete(id){
      const res = await axios.delete(`${resource}/${id}`);
      return res.data;
    },
    types:{
      async getAll(){
        const res = await axios.get(`${typeResource}`);
        return res.data;
      },
      async get(id){
        if(!id){
          throw new Error('Id argument reguired.');
        }
        const res = await axios.get(`${typeResource}/${id}`);
        return res.data;
      },
      async create(payload){
        const formData = await createFormData();
        Object.keys(payload).forEach((k)=>{ payload[k] === null ? formData.append(k,'null'):formData.append(k,payload[k]) });
        const res = await axios.post(`${typeResource}`,formData, {headers:{'Content-Type':'multipart/form-data'}});
        return res.data;
      },
      async update(id,payload){
        const formData = await createFormData();
        Object.keys(payload).forEach((k)=>{ payload[k] === null ? formData.append(k,'null'):formData.append(k,payload[k]) });
        const res = await axios.put(`${typeResource}/${id}`,formData, {headers:{'Content-Type':'multipart/form-data'}});
        return res.data;
      },
      async delete(id){
        const res = await axios.delete(`${typeResource}/${id}`);
        return res.data;
      }
    }
  }
}
