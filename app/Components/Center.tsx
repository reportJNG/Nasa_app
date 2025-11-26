'use client'
import { useEffect, useState } from 'react';
import styles from './Center.module.css';
import { nasaloader, rnasa } from '../routes/nasa';
import { FiRefreshCw } from 'react-icons/fi';
import Image from 'next/image';

export default function Center() {
  const [data, setData] = useState<rnasa | null>(null);
  const [loading, setLoading] = useState(false);

  const getinfo = async () => {
    setLoading(true);
    try {
      const dats = await nasaloader();
      setData(dats);
    } catch (err) {
      console.log('failed', err);
    } finally {
      setLoading(false);
    }
  };

  // Auto-load on mount
  useEffect(() => {
    getinfo();
  }, []);

  return (
    <div className={styles.container}>
      {/* Loading */}
      {loading && <p className={styles.loading}>Loading NASA Photo...</p>}

      {/* Content */}
      {!loading && data && (
        <div className={styles.box}>
          <div className={styles.title}>
            <h2 className={styles.texttiel}>{data.title}</h2>
          </div>

          <div className={styles.photobox}>
            <Image
              src={data.hdurl}
              alt="Nasa Photo"
              width={800}
              height={450}
              style={{ width: '100%', height: 'auto' }}
              className={styles.photo}
            />
          </div>

          <div className={styles.data}>
            <div className={styles.date}>
              <h4 className={styles.txtdate}>Date: {data.date}</h4>
            </div>

            <div className={styles.explain}>
              <p className={styles.explaintxt}>{data.explanation}</p>
            </div>
          </div>
        </div>
      )}

      {/* Refresh Button */}
      <div className={styles.btn} onClick={getinfo}>
        <FiRefreshCw />
      </div>
    </div>
  );
}
