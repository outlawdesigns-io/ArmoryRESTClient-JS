import { createFormData } from '../formData.js';
const resource = '/ammo';
const typeResource = '/ammotype';
const purchaseResource = '/ammopurchase';

export default function createAmmo(axios){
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
    },
    purchases:{
      async getAll(){
        const res = await axios.get(`${purchaseResource}`);
        return res.data;
      },
      async get(id){
        if(!id){
          throw new Error('Id argument reguired.');
        }
        const res = await axios.get(`${purchaseResource}/${id}`);
        return res.data;
      },
      async create(payload){
        const formData = await createFormData();
        Object.keys(payload).forEach((k)=>{ payload[k] === null ? formData.append(k,'null'):formData.append(k,payload[k]) });
        const res = await axios.post(`${purchaseResource}`,formData, {headers:{'Content-Type':'multipart/form-data'}});
        return res.data;
      },
      async update(id,payload){
        const formData = await createFormData();
        Object.keys(payload).forEach((k)=>{ payload[k] === null ? formData.append(k,'null'):formData.append(k,payload[k]) });
        const res = await axios.put(`${purchaseResource}/${id}`,formData, {headers:{'Content-Type':'multipart/form-data'}});
        return res.data;
      },
      async delete(id){
        const res = await axios.delete(`${purchaseResource}/${id}`);
        return res.data;
      },
      async getAwaitingDelivery(){
        const res = await axios.get("/waiting");
        return res.data;
      },
      async receive(payload){
        const res = await axios.put(`${purchaseResource}/${payload}/receive`);
        return res.data;
      }
    }
  }
}
