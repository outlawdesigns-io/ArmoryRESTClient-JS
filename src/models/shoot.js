import { createFormData } from '../formData.js';
const resource = '/shoot';
const target = '/target';

export default function createShoots(axios){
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
      const res = await axios.post(`${resource}`,formData,{headers:{'Content-Type':'multipart/form-data'}});
      return res.data;
    },
    async addTargetImage(payload){
      const formData = await createFormData();
      formData.append('File',payload.File);
      formData.append('Shoot',payload.Shoot);
      const res = await axios.post(`${resource}/${payload.Shoot}/target`,formData,{headers:{'Content-Type':'multipart/form-data'}});
    },
    async getTargetImagesByShootId(payload){
      const res = await axios.get(`${resource}/${payload}/target`);
      return res.data;
    }
  }
}
