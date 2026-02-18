interface ListParams {
  state: string
  city: string
  neighborhood: string
}

interface VIACEPZipCode {
  cep: string
  logradouro: string
  complemento: string
  unidade: string
  bairro: string
  localidade: string
  uf: string
  estado: string
  regiao: string
  ibge: string
  gia: string
  ddd: string
  siafi: string
}

export class VIACEPService {
  async list({ state, city, neighborhood }: ListParams): Promise<VIACEPZipCode[]> {
    const url = this.createUrl(`${state}/${city}/${neighborhood}`)
    const response = await fetch(url)

    if (!response.ok) {
      throw new Error('Error when fetching VIACEP API')
    }

    const data = await response.json() as VIACEPZipCode[]

    return data
  }

  async get(zipCode: string): Promise<VIACEPZipCode> {
    const url = this.createUrl(`${zipCode}`)
    const response = await fetch(url)

    if (!response.ok) {
      throw new Error('Error when fetching VIACEP API')
    }

    const data = await response.json() as VIACEPZipCode

    return data
  }
  
  
  private createUrl(complement: string): string {
    return `https://viacep.com.br/ws/${complement}/json`
  }


}