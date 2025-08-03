import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class SftpService {
  private api = 'http://localhost:8000';

  constructor(private http: HttpClient) {}

  connect(data: any): Observable<any> {
    const formData = new FormData();
    formData.append('host', data.host);
    formData.append('username', data.username);
    formData.append('password', data.password);
    formData.append('remote_path', data.remote_path);
    return this.http.post(`${this.api}/connect`, formData);
  }

  listFiles(): Observable<any> {
    return this.http.get(`${this.api}/files`);
  }

  uploadFile(file: File): Observable<any> {
    const formData = new FormData();
    formData.append('file', file, file.name);
    return this.http.post(`${this.api}/upload`, formData);
  }

  downloadFile(filename: string): Observable<any> {
    let params = new HttpParams().set('filename', filename);
    return this.http.get(`${this.api}/download`, { params });
  }

  deleteFile(filename: string): Observable<any> {
    let params = new HttpParams().set('filename', filename);
    return this.http.delete(`${this.api}/delete`, { params });
  }

  disconnect(): Observable<any> {
    return this.http.post(`${this.api}/disconnect`, {});
  }
}
